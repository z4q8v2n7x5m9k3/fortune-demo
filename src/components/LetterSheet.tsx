import { LETTER } from '../data/guide'
import { Sheet } from './Sheet'

/** The General Manager's letter, word for word from the hotel's directory. */
export function LetterSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet label="A letter from the General Manager" onClose={onClose} top>
      <article className="note">
        <img src="img/fortune.png" alt="Fortune" width={720} height={195} />
        <h2>Dear Guest,</h2>
        {LETTER.map((text) => <p key={text}>{text}</p>)}
        <p>Yours sincerely,</p>
        <footer><b>General Manager</b>Hotel Fortune Riviera, Jammu</footer>
      </article>
    </Sheet>
  )
}
