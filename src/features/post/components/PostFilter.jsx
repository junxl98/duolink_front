import { buildFilters } from '../constants/filters'
import './PostFilter.css'

export default function PostFilter({ game, values, onChange, onReset }) {
  const filters = buildFilters(game)

  return (
    <section className="panel post-filter">
      <div className="post-filter__head">
        <h3>필터</h3>
        <button className="link-btn" onClick={onReset}>
          초기화
        </button>
      </div>

      <div className="post-filter__grid">
        {filters.map((f) => (
          <label key={f.key} className="post-filter__field">
            <span>{f.label}</span>
            <select className="select" value={values[f.key]} onChange={(e) => onChange(f.key, e.target.value)}>
              {f.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </section>
  )
}
