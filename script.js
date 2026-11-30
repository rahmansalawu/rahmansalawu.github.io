const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function initMissedCallDemo() {
  const form = document.querySelector("#missed-call-form");
  const output = document.querySelector("#missed-call-output");
  const recovered = document.querySelector("#recovered-revenue");
  const speed = document.querySelector("#response-speed");
  const priority = document.querySelector("#lead-priority");

  if (!form || !output) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const service = data.get("service");
    const value = Number(data.get("value"));
    const urgency = data.get("urgency");
    const name = data.get("name") || "there";
    const score = Math.min(99, Math.round(value / 80 + (urgency === "Emergency" ? 30 : 12)));

    recovered.textContent = currency(value * 0.35);
    speed.textContent = "Under 60s";
    priority.textContent = score >= 70 ? "High" : "Medium";

    output.textContent = `SMS draft:
Hi ${name}, this is Keem Smile Dentistry. Sorry we missed your call about ${service}. We can help. Reply 1 for the next available appointment, 2 for pricing questions, or 3 if this is urgent.

Internal routing:
Priority: ${score >= 70 ? "High" : "Medium"}
Reason: ${urgency} request with estimated value of ${currency(value)}.
Next action: Call back within 5 minutes and send booking link if no answer.`;
  });
}

function initLeadScoringDemo() {
  const form = document.querySelector("#lead-score-form");
  const output = document.querySelector("#lead-score-output");
  const scoreNode = document.querySelector("#score-value");
  const actionNode = document.querySelector("#next-action");
  const sourceNode = document.querySelector("#source-quality");

  if (!form || !output) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const intent = Number(data.get("intent"));
    const urgency = Number(data.get("urgency"));
    const source = data.get("source");
    const budget = Number(data.get("budget"));
    const sourceBonus = source === "Google Search" ? 18 : source === "Referral" ? 16 : 9;
    const score = Math.min(100, intent + urgency + sourceBonus + Math.round(budget / 300));

    scoreNode.textContent = String(score);
    sourceNode.textContent = sourceBonus >= 16 ? "Strong" : "Moderate";
    actionNode.textContent = score >= 75 ? "Call now" : score >= 55 ? "SMS + call" : "Nurture";

    output.textContent = `Lead score: ${score}/100
Recommended action: ${actionNode.textContent}
Reasoning:
- Intent contributes ${intent} points.
- Urgency contributes ${urgency} points.
- ${source} source contributes ${sourceBonus} points.
- Estimated value contributes ${Math.round(budget / 300)} points.

Sales note:
Prioritize this lead based on speed-to-contact. The system should route high-value clinical or cosmetic inquiries before low-intent form fills.`;
  });
}

function initReviewDemo() {
  const form = document.querySelector("#review-form");
  const output = document.querySelector("#review-output");
  const sentimentNode = document.querySelector("#sentiment");
  const riskNode = document.querySelector("#risk-level");
  const actionNode = document.querySelector("#review-action");

  if (!form || !output) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const rating = Number(data.get("rating"));
    const review = String(data.get("review") || "");
    const hasIssue = /wait|pain|billing|rude|refund|insurance|bad|terrible/i.test(review);
    const sentiment = rating >= 4 && !hasIssue ? "Positive" : rating <= 2 || hasIssue ? "At-risk" : "Neutral";

    sentimentNode.textContent = sentiment;
    riskNode.textContent = hasIssue || rating <= 2 ? "Escalate" : "Low";
    actionNode.textContent = hasIssue || rating <= 2 ? "Manager follow-up" : "Publish response";

    output.textContent =
      sentiment === "Positive"
        ? `Response draft:
Thank you for sharing your experience. We appreciate your trust and are glad the visit met your expectations. We look forward to seeing you again.

Internal note:
This review can be repurposed as a trust signal in local SEO and patient education content.`
        : `Response draft:
Thank you for the feedback. We are sorry your experience did not meet expectations. Please contact our office directly so we can understand what happened and work toward a resolution.

Internal note:
Escalate before posting if the review references billing, pain, treatment outcome, insurance, or staff behavior.`;
  });
}

initMissedCallDemo();
initLeadScoringDemo();
initReviewDemo();
