import { Trans } from '@lingui/react/macro'

/**
 * One big statement line between sections: a held beat of display type on the bare paper, no opener and no label. It
 * gives the page a second loud moment between the work rows and the stack band, where the rhythm would otherwise go
 * quiet. Copy is authored UI prose, so it is translated chrome.
 */
export function Statement() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="max-w-[20ch] font-display text-h2 leading-[0.98] tracking-[-0.035em] text-balance text-foreground">
          <Trans>
            I work across the stack: interfaces, data and infrastructure.
          </Trans>
        </p>
      </div>
    </section>
  )
}
