# What makes air capture expensive?

**Even with free, clean electricity, our solid capture plant would cost about $361 per net ton.** A passive collector could use wind and sunlight to cut the energy bill. To see whether it could also cut equipment costs, we [compared coatings and calculated what a panel could cost](coatings.md).

We use metric tons throughout. Gross capture counts what leaves the air. Net removal counts only what stays stored, less emissions from doing the work. We use **$100 per net ton in 2019 US dollars** as our design target so we can compare ideas with the [cost map](../cost-map/README.md).

## How much do fans matter?

We reran the [solid material model](../cost-map/src/data/solidSorbent.ts) with the same plant, output and [other costs](../cost-map/src/data/sharedLevers.ts). These are estimates in 2019 US dollars per net ton.

| What changes | Cost | What we learn |
| --- | ---: | --- |
| Starting settings | $634 | The original plant needs both electricity and expensive equipment. |
| Only the air fans use zero power | $471 | Even perfect airflow leaves heating, compression and the rest of the plant. |
| All electricity is free and emissions-free | $361 | About $192 goes to construction and financing, $101 to staff and upkeep, $57 to materials and $10 to transport and storage. Figures are rounded. |

The map groups fans with other electrical loads. We isolated fan power using [NETL, *Direct Air Capture Case Studies: Sorbent System* (2022), exhibits 6-3 and 6-10](https://www.netl.doe.gov/projects/files/DirectAirCaptureCaseStudiesSorbentSystem_070822.pdf#page=77). The calculation is 28,800 kW × 8,760 hours/year × 85% uptime ÷ 100,000 tons/year = 2,144 kWh per gross ton. We subtracted only that amount from the model's 2,267 kWh per ton for fans and pumps. We kept the original plant cost to isolate electricity savings.

Airflow resistance varies widely. [Keith et al., *A Process for Capturing CO₂ from the Atmosphere* (2018), table 1](https://davidkeith.earth/wp-content/uploads/2023/10/Keith-et-al.-2018-A-Process-for-Capturing-CO2-from-the-Atmosphere.pdf#page=6) estimate just **61 kWh per gross ton** for fans in a liquid design. At the map's $60/MWh that is $3.66 per gross ton in 2019 dollars for fan electricity alone. Eliminating fans would save little there.

## What has worked outdoors?

| Approach | Evidence | Remaining question |
| --- | --- | --- |
| Wind at night, sunlight by day | A Berkeley and Boston University team reported a month of outdoor tests. Air passes over a coating at night. By day the chamber closes. Sunlight heats the coating and a solar-powered pump collects the gas. | The team's optimistic $90 per ton of capture relies on a projected 20–30 years of material life. The abstract gives no dollar year or demonstrated cost per net ton stored. [Lubner et al., *Energy Autarkic Direct Air Capture of Carbon Dioxide* (2024), conference abstract](https://imece.secure-platform.com/a/solicitations/236/sessiongallery/17915/application/150879) · [Device description (2026), figs. 1–2](https://patents.justia.com/patent/20260373660) |
| Wind over membranes backed by liquid | In Larne, Northern Ireland, the pilot absorbed 24.9 tons in 467 operating days. Its meter recorded just 8.4 tons recovered as gas. | Some CO₂ stayed in the liquid and the meter missed low flows. Neither number proves permanent removal. [CO₂CirculAir, *SMART-DAC Phase 2 Final Report* (2025), pp. 25–27, table 4](https://assets.publishing.service.gov.uk/media/695cf1e134c664251c38a0ee/CO2CirculAir-B-V-final-report.pdf#page=25) |
| Solar heat and water from air | A resin and silica gel prototype delivered 2.89–7.24 g of CO₂ per cycle across three tests. Sunlight released over 97% of the CO₂ already on the resin within 50 minutes. | That measures release from a loaded device. How fast would wind refill it? [*Distributed direct air capture of carbon dioxide by synergistic water harvesting* (2024), fig. 6 and supplementary fig. 15](https://www.nature.com/articles/s41467-024-53961-4#Fig6) |
| Lime on trays | Heirloom reports capturing CO₂ in Tracy, California, and storing it in concrete. | The lime still needs a kiln to release CO₂ for storage and prepare it for reuse. [Heirloom, *Technology*, process and Tracy sections (company description, accessed 2026)](https://www.heirloomcarbon.com/technology) |

## Could farmland do the work?

Rain and soil water let dissolved CO₂ react with crushed basalt. Dry ground limits that reaction. Other acids can dissolve the rock too, so rock loss alone can overstate removal.

- In Illinois, four yearly applications of 50 tons of rock per hectare gave an estimated removal **potential** of 10.5 ± 3.8 tons of CO₂ per hectare. That is about 53 ± 19 kg per ton of rock before project emissions. The trial reported 12% more corn in 2020 and 16% more soybeans in 2019 than on untreated plots. Researchers found no significant increase in trace metals in the grain. [Beerling et al., *Enhanced weathering in the US Corn Belt delivers carbon removal with agronomic benefits* (2024), abstract and fig. 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC10907306/)
- In Australian sugarcane fields the soil became less acidic, but yield did not increase in the reported harvest. Other acids drove most of the weathering. [Holden et al., *In-field carbon dioxide removal via weathering of crushed basalt applied to acidic tropical agricultural soil* (2024), abstract](https://researchonline.jcu.edu.au/84066/)

The [rock model](../cost-map/src/data/rockWeathering.ts) starts at 175 kg **net** per ton of rock and about $144 per net ton of CO₂ in 2019 dollars. Substituting the Illinois potential into that calculation gives about $480 per ton of **potential** removal. The comparison leaves out full trucking and measurement costs. An estimate of net removal would also need to deduct project emissions from the field result.
