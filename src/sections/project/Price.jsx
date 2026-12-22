import Ico, { ICON } from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';
import { sft } from '@/lib/format';

/* A labelled number input with its slider (the page script keeps the two in step and works out the price). */
function Field({ id, label, prefix, suffix, value, min, max, step, aria, small = true, mode = 'decimal' }) {
  return (
    <div className="fld">
      <label htmlFor={id}>
        {label}{' '}
        <span className="num">
          {prefix}
          <input id={id} className={small ? 'sm' : undefined} inputMode={mode} defaultValue={value} />
          {suffix}
        </span>
      </label>
      <input type="range" data-for={id} min={min} max={max} step={step} defaultValue={value} aria-label={aria} />
    </div>
  );
}

/** Price by square feet: a row per home, and the price and EMI calculator. */
export default function Price({ p }) {
  const units = p.project.units;
  const gstOn = p.price.gstOn;
  const v = (id, fallback) => p.price.defaults?.[id] ?? fallback;
  const body = (
    <>
      <div className="pr-h">
        <h2 className="f">
          Price by <em>square feet.</em>
        </h2>
        <span className="smp">{p.price.tag || 'Sample rate, for layout only'}</span>
      </div>
      <table className="pr-t">
        <thead>
          <tr>
            <th>Home</th>
            <th>Size</th>
            <th>Rate per sft</th>
            <th>Base price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {units.map((u, k) => (
            <tr key={k}>
              <Raw as="td" data-l="Home" html={p.price.rows[k]?.[0]} />
              <td data-l="Size">
                <b>{sft(u.sft)}</b>
              </td>
              <td data-l="Rate per sft">
                <b data-rate></b>
              </td>
              <td data-l="Base price">
                <b data-price></b>
              </td>
              <td>
                <button type="button" className="bt o" data-unit={k} data-go="1">
                  <Ico d={ICON.calc} />
                  Calculate
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="calc" id="calc">
        <div className="calc-in">
          <h3>
            Your price, <em>worked out.</em>
          </h3>
          {p.price.sizeChoice !== false && (
            <div className="fld">
              <div className="lb">Home size</div>
              <div className="seg" role="group" aria-label="Home size">
                {units.map((u, k) => (
                  <button key={k} type="button" data-unit={k} aria-pressed="false">
                    {sft(u.sft)}
                  </button>
                ))}
              </div>
            </div>
          )}
          <Field
            id="cRate"
            label="Rate per sft"
            prefix="₹"
            value={v('cRate', '10000')}
            min="5000"
            max="25000"
            step="100"
            aria="Rate per sft"
            small={false}
            mode="numeric"
          />
          <div className="two">
            <Field
              id="cOther"
              label="Parking and other charges"
              prefix="₹"
              suffix=" L"
              value={v('cOther', '0')}
              min="0"
              max="50"
              step="0.5"
              aria="Other charges in lakh"
            />
            <Field
              id="cReg"
              label="Stamp duty and registration"
              suffix="%"
              value={v('cReg', '7.5')}
              min="0"
              max="10"
              step="0.1"
              aria="Stamp duty and registration percent"
            />
          </div>
          <div className="fld">
            <div className="lb">GST, while under construction</div>
            <div className="seg" role="group" aria-label="GST">
              <button type="button" id="cGst" aria-pressed={gstOn}>
                Add {p.project.gst}%
              </button>
              <button type="button" id="cGst0" aria-pressed={!gstOn}>
                Not applicable
              </button>
            </div>
          </div>
          <div className="two">
            <Field
              id="cDown"
              label="Down payment"
              suffix="%"
              value={v('cDown', '20')}
              min="10"
              max="90"
              step="1"
              aria="Down payment percent"
            />
            <Field
              id="cInt"
              label="Loan interest"
              suffix="%"
              value={v('cInt', '8.5')}
              min="6"
              max="14"
              step="0.05"
              aria="Loan interest percent"
            />
          </div>
          <Field
            id="cYrs"
            label="Loan period"
            suffix="years"
            value={v('cYrs', '20')}
            min="5"
            max="30"
            step="1"
            aria="Loan period in years"
            mode="numeric"
          />
        </div>
        <div className="calc-out" data-dark aria-live="polite">
          <span className="k" id="oUnit"></span>
          <div className="tot" id="oTot"></div>
          <span className="note" id="oEff" style={{ margin: 0 }}></span>
          <div className="bar" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
          <dl>
            {[
              ['dot1', 'Base price', 'oBase'],
              ['dot2', 'Parking and other charges', 'oFloor'],
              ['dot3', 'GST', 'oGst'],
              ['dot4', 'Stamp duty and registration', 'oReg'],
            ].map(([dot, label, id]) => (
              <div key={id}>
                <dt>
                  <i className={dot}></i>
                  {label}
                </dt>
                <dd id={id}></dd>
              </div>
            ))}
          </dl>
          <div className="emi">
            <div>
              <span className="k">Monthly EMI</span>
              <br />
              <b id="oEmi"></b>
            </div>
            <span className="note" id="oLoan" style={{ margin: 0 }}></span>
          </div>
          <a className="bt g" id="cWa" target="_blank" rel="noopener" href="#">
            <Ico d="M4 20l1.200-4A8.200 8.200 0 1 1 8 18.900zM9 8.600c.2 2.600 3.600 6 6.300 6.400l1-1.400-1.900-1-.9.800a5 5 0 0 1-2.400-2.400l.8-.9-1-1.900z" />
            Get the exact price
          </a>
          <p className="note">
            An estimate only. Rate, taxes, duties and loan terms change; our team confirms the final figures.
          </p>
        </div>
      </div>
    </>
  );
  return p.price.wrapSection ? (
    <section className="pr" id="price">
      <div className="w">{body}</div>
    </section>
  ) : (
    <div className="pr" id="price">
      {body}
    </div>
  );
}
