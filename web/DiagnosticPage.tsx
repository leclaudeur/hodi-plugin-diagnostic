import { Download, Flag, Image, Trash2 } from 'lucide-react'
import { useState } from 'react'
import {
  EmptyState,
  MoreRow,
  SectionPage,
  SettingRow,
  SettingsCard,
  SourceAvatar,
  StatusLine,
  askToConfirm,
  shortAgo,
  showDone,
  showError,
  usePluginLinks,
  usePluginTranslation
} from 'hodi:sdk'
import {
  type ReportedArticle,
  type Summary,
  isProofRefusal,
  reportsChanged,
  useAsked,
  useDiagnosticApi,
  useMarkSeen
} from './api.ts'
import { issuesText, sizeText } from './format.ts'
import LimitsCard from './LimitsCard.tsx'
import ReportedSkeleton from './ReportedSkeleton.tsx'

// Past three rows the others fold under a last one, which never hides a single row (as the teens' requests).
const FOLDED = 3
const PACK_HREF = '/api/server/plugins/diagnostic/pack'
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

// The admin empties the list once the pack is sent, after confirming.
const useClear = () => {
  const { t } = usePluginTranslation()
  const ask = useDiagnosticApi('server')
  const [clearing, setClearing] = useState(false)

  const clear = () =>
    askToConfirm({
      title: t('page.clearTitle'),
      message: t('page.clearMessage'),
      label: t('page.clearButton'),
      proof: {},
      // A wrong password or code stays in Hodi's dialog; anything else closes it with an error.
      onConfirm: async proof => {
        setClearing(true)
        try {
          await ask('/reports', { method: 'DELETE', proof })
          reportsChanged()
          showDone(t('page.cleared'))
        } catch (error) {
          if (isProofRefusal(error)) throw error
          showError(t('page.failed'))
        } finally {
          setClearing(false)
        }
      }
    })

  return { clearing, clear }
}

// An article reported or spotted, with its issues, whether it has a screenshot, its source and when.
const ReportedRow = ({ row }: { row: ReportedArticle }) => {
  const { t } = usePluginTranslation()
  const links = usePluginLinks()
  return (
    <li>
      <a className="diagnostic-row" href={links.article(row.articleId)}>
        <span className="diagnostic-row-title">{row.title}</span>
        <span className="diagnostic-row-issues">
          {row.auto ? `${t('page.auto')} · ${lowerFirst(issuesText(row.issues, t))}` : issuesText(row.issues, t)}
          {row.captures > 0 && (
            <Image
              size={14}
              className="diagnostic-capture-icon"
              aria-label={t('page.withCaptures', { count: row.captures })}
            />
          )}
        </span>
        <span className="diagnostic-row-meta">
          <SourceAvatar sourceId={row.sourceId} sourceName={row.sourceName} size={18} />
          <span>{row.sourceName}</span>
          {row.reports > 1 && <span>· {t('page.times', { count: row.reports })}</span>}
          <span className="diagnostic-row-time">· {shortAgo(new Date(row.at).toISOString())}</span>
        </span>
      </a>
    </li>
  )
}

// How full the pack is, against the room the server's admin gives it.
const PackGauge = ({ summary }: { summary: Summary }) => {
  const { t, language } = usePluginTranslation()
  const room = summary.limits.megabytes * 1_000_000
  const share = Math.min(1, summary.bytes / room)
  return (
    <div className="diagnostic-gauge">
      <progress className="diagnostic-gauge-bar" value={share} max={1} aria-label={t('page.gaugeLabel')} />
      <span className="diagnostic-gauge-text">
        {t('page.gauge', { size: sizeText(summary.bytes, language, t), room: sizeText(room, language, t) })}
      </span>
    </div>
  )
}

// Serveur › Diagnostic: the pack to download and how full it is, what every profile reported or Hodi spotted, the
// limits, and emptying the list once the pack is sent.
const DiagnosticPage = ({ layout }: { layout: 'desktop' | 'phone' }) => {
  const { t } = usePluginTranslation()
  const { data, failed } = useAsked<Summary>('/summary', 'server')
  // Each time the list comes with more articles, they are seen.
  useMarkSeen(data?.articles)
  const [unfolded, setUnfolded] = useState(false)
  const { clearing, clear } = useClear()

  const rows = data?.rows ?? []
  const folded = !unfolded && rows.length > FOLDED + 1
  const shown = folded ? rows.slice(0, FOLDED) : rows

  // The server answers with the zip as an attachment: the page stays where it is.
  const download = () => {
    const link = document.createElement('a')
    link.href = PACK_HREF
    link.download = ''
    link.click()
  }

  return (
    <SectionPage title={t('page.title')} intro={t('page.intro')} layout={layout}>
      {failed && !data && <StatusLine tone="error">{t('page.failed')}</StatusLine>}
      <SettingsCard label={t('page.pack')}>
        <SettingRow
          label={t('page.packTitle')}
          hint={data && data.articles > 0 ? t('page.articles', { count: data.articles }) : t('page.packEmpty')}
          action={{
            label: t('page.download'),
            icon: Download,
            disabled: !data || data.articles === 0,
            onClick: download
          }}
        />
        {data && <PackGauge summary={data} />}
      </SettingsCard>

      <SettingsCard label={t('page.reported')}>
        {!data && !failed ? (
          <ReportedSkeleton />
        ) : data && rows.length === 0 ? (
          <EmptyState icon={<Flag size={20} />} title={t('page.emptyTitle')} compact>
            {t('page.emptyText')}
          </EmptyState>
        ) : (
          <ul className={unfolded ? 'diagnostic-list diagnostic-list-open' : 'diagnostic-list'}>
            {shown.map(row => (
              <ReportedRow key={row.articleId} row={row} />
            ))}
            {folded && (
              <li>
                <MoreRow label={t('page.more', { count: rows.length - FOLDED })} onClick={() => setUnfolded(true)} />
              </li>
            )}
          </ul>
        )}
      </SettingsCard>

      {data && <LimitsCard summary={data} />}

      <SettingsCard label={t('page.after')}>
        <SettingRow
          label={t('page.clear')}
          hint={t('page.clearHint')}
          action={{
            label: t('page.clearButton'),
            icon: Trash2,
            look: 'danger',
            busy: clearing,
            disabled: rows.length === 0,
            onClick: clear
          }}
        />
      </SettingsCard>
    </SectionPage>
  )
}

export default DiagnosticPage
