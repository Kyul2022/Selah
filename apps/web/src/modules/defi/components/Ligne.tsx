import { NOTES, BRUN } from '../constants'
import { S } from '../styles'
import type { NoteVal } from '../types'

type Props = {
  label: string
  val: NoteVal | undefined
  onNote: (val: NoteVal) => void
}

export function Ligne({ label, val, onNote }: Props) {
  return (
    <div style={S.ligne}>
      <span style={{ ...S.itemLabel, color: val === 3 ? '#B8A388' : BRUN }}>
        {label}
      </span>
      <div style={{ display: 'flex', gap: 7, flexShrink: 0 }}>
        {NOTES.map((n) => {
          const sel = val === n.val
          return (
            <button
              key={n.val}
              type="button"
              onClick={() => onNote(n.val)}
              aria-label={`${label} : ${n.label}`}
              style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                cursor: 'pointer',
                background: sel ? n.color : '#FFFFFF',
                border: `2px solid ${sel ? n.color : '#EEDFCB'}`,
                transform: sel ? 'scale(1.12)' : 'scale(1)',
                transition: 'all .15s ease',
                boxShadow: sel ? `0 2px 8px ${n.color}55` : 'none',
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
