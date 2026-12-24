import { tr, trAround, type RcWords } from "@/lib/rc/tr";
import Rc6DFinalForm from "@/components/rc6/dynamic/Rc6DFinalForm";

/** Final CTA: heading/copy use the product name from the API; the callback form is the live form stack (Rc6DFinalForm). */
export default function Rc6DFinalCta({ productId, name, w }: { productId: number; name: string; w?: RcWords }) {
  return (
    <section className="final" id="final-cta">
      <div className="container final-grid">
        <div>
          <h2>{trAround(w, "dont_buy", "blind_get_numbers_first", name, "Don't Buy", "Blind. Get the Numbers First.").replace(/ ["“”]+(?=\S)/g, " ")}</h2>{/* Old: Don&apos;t Buy {name} Blind. Get the Numbers First. (the regex drops the stray leading quote the API sends in EN: "\"Blind.") */}
          <p>{trAround(w, "get_region_wise", "prices_forecast_analyst_insight", name, "Get region-wise", "prices, forecast and analyst insight before your next purchase decision.")}</p>{/* Old: Get region-wise {name} prices, forecast and analyst insight before your next purchase decision. (2026-12-04 -> split static_words keys) */}
          <ul className="checks">
            <li>{tr(w, "free_sample_data_on_request", "Free sample data on request")}</li>
            <li>{tr(w, "tailored_to_region_and_requirement", "Tailored to your region and requirement")}</li>
            <li>{tr(w, "analyst_support_after_delivery", "Analyst support after delivery")}</li>
          </ul>
        </div>
        <div className="form-card">
          <div className="form-wrap">
            <p className="fh">{tr(w, "request_a_callback", "Request a Callback")}</p>
            <p className="fsub">{tr(w, "quick_form_reach_out", "Quick form. We will reach out shortly.")}</p>
            <Rc6DFinalForm productId={productId} productName={name} sendText={tr(w, "request_callback", "Request Callback")} consent={tr(w, "details_used_only_to_respond", "Your details are used only to respond to this request.")} />
          </div>
        </div>
      </div>
    </section>
  );
}
