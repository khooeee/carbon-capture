# Can an inexpensive coating capture CO₂ for years outdoors?

**The best lead is the solar panel. The missing evidence is a year of measured output and a price for the complete unit.** None of the public tests reviewed here established low installed cost, years of outdoor use and enough CO₂ delivered for permanent storage together.

## What can the panel cost?

The [*Passive Carbon Capture Device Using Solar Energy* patent application (2026), Summary and fig. 1](https://patents.justia.com/patent/20260373660) claims up to **36 kg of CO₂ per square meter per year**. It describes a chamber, coated metal, valves and a solar-powered pump. The application does not document a full year of metered gas deliveries at that rate.

At our [target of $100 per net metric ton](README.md), each kilogram of net removal allows ten cents of spending. The table uses 2019 US dollars.

| Net CO₂ per m² per year | Annual budget per m² for everything | Most we could pay up front per m² if running costs were zero |
| ---: | ---: | ---: |
| 36 kg | $3.60 | $32.68 |
| 18 kg | $1.80 | $16.34 |

The first row assumes every captured molecule counts toward net removal. The second halves output to show sensitivity to lost production, incomplete recovery or emissions. Both are our scenarios. We use the cost map's [10% annual return](../cost-map/src/data/sharedLevers.ts) and [25-year repayment period](../cost-map/src/model/yearlyCharge.ts). Divide the annual budget by the yearly repayment fraction, `0.10 / (1 − 1.10⁻²⁵)`, to get the upfront limit. Maintenance, replacements, power, compression, transport, storage and verification all reduce it.

## What survived repeated use?

A cycle means taking up CO₂ and then releasing it for collection. The first row covers the [solar design](README.md#what-has-worked-outdoors). The others use different materials and test conditions. A cycle can take minutes in the lab or a full day outdoors.

| Material | What the evidence shows | What to check next |
| --- | --- | --- |
| Berkeley team's porous coating | The team reported a month of outdoor prototype tests and projected 20–30 years of material life. A later abstract cites over 8,000 cycles. The 2026 update still describes decades as a projection. [1](#sources) | At one cycle per day, 20–30 years means roughly 7,300–10,950 cycles. Ask for the measured cycle history and gas recovered per m² through different seasons. |
| CA-1, a plastic that binds CO₂ | In a lab using ambient air, capacity fell **2.79% after 500 cycles** when the researchers released CO₂ at 75 °C under vacuum (200 mbar). It fell **28.74%** at 80 °C and atmospheric pressure. [2](#sources) | Pressure and temperature both changed. Compare how much longer the material lasts with the cost of sealing and pumping the chamber. |
| Treated carbon cloth | After **847 cycles** the cloth had lost about **20%** of its capacity. Researchers heated it electrically in a box at 12–27% relative humidity. [3](#sources) | Check seasonal moisture, weathering and electricity per kilogram of gas collected. |
| Treated wood waste | Researchers reported **10 cycles with outdoor air** and **40 with pure CO₂**. They tested solar heating separately. [4](#sources) | The dry material was expensive to prepare. See the calculation below. |
| Arbon's moisture-sensitive material | The company reports **30,000 cycles** without degradation. It captures CO₂ when dry and releases it when wet. [5](#sources) | The company page gives no test protocol or outdoor output history. Verify the water requirement, gas purity, cost and independent measurements. |

## Why waste wood is still expensive

The wood study [4](#sources) estimated **US$314 per kg of dry material**. The chemical treatment and freeze-drying dominated the cost. This is a preliminary preparation estimate. The authors do not give a dollar base year in the main text, so we keep it separate from the cost map.

The paper reports 0.15 mmol/g in one outdoor-air exposure and about 0.20 mmol/g in the repeated tests. Using both as scenarios avoids relying on the much higher uptake in pure CO₂.

| Calculation for 1 kg of treated wood | Result |
| --- | ---: |
| Uptake per cycle, using the [molecular weight of CO₂](https://webbook.nist.gov/cgi/cbook.cgi?Name=Carbon+dioxide) (NIST Chemistry WebBook, accessed 2026) | 0.15–0.20 mol × 44.0095 g/mol ≈ 6.6–8.8 g |
| One full cycle every day for 25 years | 60–80 kg CO₂ |
| Preparation cost alone divided by that lifetime output | **About $3,900–$5,200 per ton** in the study's dollars |

This is our optimistic scenario. We assume 365 full cycles each year for the entire panel lifetime, no degradation, complete recovery and permanent storage, zero emissions and no financing costs. The researchers tested just 10 cycles with outdoor air.

In a separate calculation using our 2019-dollar target, 60–80 kg of lifetime net removal × $0.10/kg allows just **$6–$8 per kg of material** before financing, even if everything else is free. Revisit this material if a manufacturer can show much cheaper production or higher output.

## Which evidence would change the decision?

**Follow up on the solar panel first.** Ask the team for a full year of gas flow, purity, power, downtime and replacement records per square meter of installed panel, plus a cost estimate for a complete unit. A test using outdoor air in a lab misses rain, dirt, exposure to sunlight and seal failures.

Compare natural airflow and a small fan on the same coated area. Measure the extra CO₂ recovered and the electricity used. Deduct emissions and count only CO₂ stored durably. If repaying the panel alone costs more than the annual budget at the measured output, stop pursuing that design. Otherwise include the remaining operating and storage costs before deciding.

## Sources

1. Lubner et al., [*Energy Autarkic Direct Air Capture of Carbon Dioxide*](https://imece.secure-platform.com/a/solicitations/236/sessiongallery/17915/application/150879) (2024), final two paragraphs of the conference abstract. Zeng, [*Energetically Autarkic Direct Air Capture of Carbon Dioxide*](https://imece.secure-platform.com/a/solicitations/261/sessiongallery/21237/application/164515) (2025), first paragraph. Lubner et al., [*Grid-Independent Direct Air Capture of Carbon Dioxide*](https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2026-mrs-spring-meeting/2026-mrs-spring-meeting-4436742) (2026), conference abstract, paragraphs 2–3.
2. Hunt et al., [*Representative longevity testing of direct air capture materials*](https://doi.org/10.1016/j.cej.2024.148901) (2024), abstract, CA-1 test conditions and final capacities.
3. Petzall et al., [*Developing Joule-heating regeneration of carbon-based adsorbents for Direct Air Capture*](https://doi.org/10.1016/j.cej.2025.169247) (2025), [fig. 7 and discussion](https://api.repository.cam.ac.uk/server/api/core/bitstreams/286b0998-3a7b-4365-a3ad-869572aea84e/content#page=7).
4. Qi et al., [*Upcycling Wood Waste into Solar-Driven Regenerative Sorbent for Direct Air Capture*](https://pmc.ncbi.nlm.nih.gov/articles/PMC13014533/) (2026), pp. 5509–5510, fig. 5c–f and the cost discussion referencing table S8.
5. Arbon, [*Technology*](https://www.arboncorp.com/technology) (company page, accessed 2026), “Release CO₂ when wet”.
