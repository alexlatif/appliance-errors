# Technical evidence for ApplianceErrors guides

For new or revised technical guidance, the reviewing editor records the guide URL, model or control family, document title and URL, applicable section, claim supported, reviewer, review date and release revision. A model lookup can identify the appliance. A service-mode sequence needs a document that actually supplies the sequence for that model. When the evidence covers only an owner-facing check, limit the guide to that check.

Record each high-consequence instruction separately. A list of possible causes does not establish their relative frequency. A published percentage needs a measured numerator, denominator and population applicable to the named models. Remove unsupported rates from summaries, cause lists, FAQs and structured data together. Check the rendered page, its metadata and entry points that reuse the same data. The person responsible for publishing signs off the scoped claim and final copy. Mark unverified variants explicitly and escalate technician-only diagnosis to service.

## Pilot review record • December 8, 2026

Initial source review by Codex. Publication sign-off and live verification are recorded separately.

| Guide | Supported scope and source | Disposition |
|---|---|---|
| GE washer diagnostics | GTW750CSL1WS is identifiable in [GE's model catalog](https://www.geapplianceparts.com/store/parts/assembly/GTW750CSL1WS), including the owner's manual. | Confirmed model identity. Hold an exact service-entry button sequence until the matching tech sheet and section are identified. |
| Frigidaire oven F15 | The [ES 630B service sheet, F15 row](https://content.syndigo.com/asset/594e5116-6811-4e60-944e-d4504d9202de/original.pdf) describes the control-to-relay link. A [different controller sheet, F15 row](https://content.syndigo.com/asset/ebbe06c8-80dd-4dd9-8b84-0905e400d78f/original.pdf) describes a self-check fault. Neither provides repair incidence. | Correct the generic meaning and remove the 40/30/25/5 percentages and universal parts-replacement order. Record this accuracy correction separately from a later SEO treatment. |
| GE dishwasher reset | [GE support, “Beeping Sound, Blinking or Will Not Start”](https://products.geappliances.com/appliance/gea-support-search-content?contentId=17380) distinguishes Start/Reset panel behavior and directs owners to model manuals. | Use only the documented owner-facing action for the identified panel. Hold instructions about other panels and recurring faults until documented. |
| Samsung washer diagnostics | [Samsung Smart Install](https://www.samsung.com/us/support/answer/ANS10004796/) has separate front- and top-load sections and addresses an existing error display. [Smart Care compatibility](https://www.samsung.com/us/support/answer/ANS10004808/) identifies the relevant button. | Distinguish Smart Care, Smart Install and technician service mode. Hold service-mode instructions and any model/button combination without direct evidence. |

## December 8 search and discovery release

| Guide | Model or control scope and source | Reviewed change |
|---|---|---|
| Bosch dishwasher E05 | [Bosch US dishwasher error codes, E05](https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/) | Codex checked the circuit-fault meaning, 30-second breaker reset and service escalation on 2026-12-08. Removed the unsupported inlet-valve diagnosis, replacement steps and cause percentages. Applicability requires the full E-Nr. |
| Bosch dishwasher E15 | [Bosch E15 owner guidance](https://www.bosch-home.com/us/owner-support/get-support/support-selfhelp-dishwasher-error-e15) and [fault table, p. 26](https://media3.bosch-home.com/Documents/9001931884_A.pdf) | Codex checked the water-in-base meaning and turn-off-inflow/service instruction. Removed tilt instructions and unsupported cause percentages. |
| Miele washer F50 | [Miele USA washer and washer-dryer support, F50 technical fault](https://www.mieleusa.com/support/customer-assistance/washer-1323/all/fault_f50-93191881099) | Codex checked the drum-drive meaning and service referral. The manufacturer does not identify a failed part from this code. |
| LG dryer CL | [LG CL support, control lock](https://www.lg.com/us/support/help-library/lg-dryer-error-code-a-cl-error-appears-on-the-display-or-the-select-function-button-is-not-working--20154713194321) and [DLHC1455 display, p. 31](https://media.us.lg.com/m/e3e5e3c5fb5468d/original/DLHC1455_-Owners-Manual.pdf#page=31) | Codex checked the lock indicator and model-dependent button guidance. Retain the code guide for navigation and recheck indexing against other dryer status guides. |

## Publication check

1. Compare every changed technical sentence and FAQ answer with the cited section.
2. Check the same claim in rendered HTML, search metadata and JSON-LD.
3. Record the release SHA and first verified production response. Update the comparison log for any correction to a treatment or comparison page.

On December 9, 2026, Codex checked the washer-won’t-start symptom guide against the linked GE startup sequence for GTW750/685/680 and Whirlpool front-loader startup guidance. The guide now identifies which panel each step applies to and removes the generic one-minute reset.

## December 9 traffic and accuracy release (UTC)

Source review by Codex. The named code pages carry their model scope, owner checks, escalation, FAQ and primary document in the guide data. The model entry for GE E64 supersedes the earlier heater interpretation. The GE washer pilot includes this code in a related-guide card, so its linked description changes with the correction. The four comparison pages keep their editorial content.

| Guide | Scope and source |
|---|---|
| maytag-washer-f7e3 | Maytag Pet Pro System top-load washers covered by W11565084 Rev B. Match the full model and technical sheet before applying this definition. [Maytag Pet Pro System technical manual W11565084 Rev B, fault table](https://www.maytag.com/content/dam/global/documents/202212/technical-manual-w11565084-revb.pdf#page=21) |
| maytag-washer-f7e7 | Maytag Pet Pro System top-load washers using fault table W11565084 Rev B. [Maytag W11565084 Rev B, F7E7 fault table](https://www.maytag.com/content/dam/global/documents/202212/technical-manual-w11565084-revb.pdf#page=21) |
| ge-washer-e64 | GE front-load WBVH6240, WCVH6260 and WHDVH626 families in GE service guide 31-9135. Other model families need their own fault table. [GE Technical Service Guide 31-9135, fault table on page 56](https://s3.amazonaws.com/applianceservicesecretsmembership.com_manuals/GE%2C%20Camco%2C%20Hotpoint%2C%20Mofat/GE%20Frnt%20Load%20Washer%20WBVH%20-%2031-9135.pdf#page=56) |
| samsung-washer-ap | Samsung Wi-Fi washers that show AP after holding Smart Control in the documented pairing sequence. Consult the model manual if AP appears in another context. [Samsung SmartThings washer setup, Smart Control and the AP display](https://www.samsung.com/au/support/home-appliances/connect-smartthings-to-your-samsung-washing-machine/) |
| frigidaire-dishwasher-uo | Frigidaire FGID2466QD0A using electronic-series service data sheet 808463501 Rev B. Match the product number before using its code table. [Frigidaire electronic-series service sheet, display codes](https://www.partselect.com/assets/manuals/536C738F96E273287E66DB0676D32340D4CBB38D.pdf#page=1) |
| samsung-washer-4c | Samsung washers whose manual lists 4C or 4E for a fill fault. 4C2 and 4E2 have separate hot/cold connection guidance. [Samsung washer water-fill and hose connection checks](https://www.samsung.com/us/support/troubleshoot/TSG10007295/) |
| lg-dryer-d80 | Vented LG dryers whose display and manual list d80, d90 or d95. Check the exact dryer model before using its display options. [LG dryer display guide, d80 / d90 / d95 and Flow Sense](https://www.lg.com/us/support/help-library/lg-dryer-error-code-list-CT10000011-20152310891742) |
| lg-dishwasher-ie | LG dishwashers showing IE on controls covered by the LG water inlet guide. Read the letters in order. [LG dishwasher no-water guide, IE display and supply checks](https://www.lg.com/us/support/help-library/dishwasher-no-water-ie-error-code--20154712581272) |
| lg-dryer-gas | LG gas dryers that use the gAS / 9A5 display in the LG dryer code guide. Electric dryers require their own model’s display guide. [LG dryer display guide, gAS and 9A5 on gas dryers](https://www.lg.com/us/support/help-library/lg-dryer-error-code-list-CT10000011-20152310891742) |
| maytag-washer-ol | Maytag top-load washers that show oL on the display. [Maytag top-load washer oL display and load correction](https://producthelp.maytag.com/Laundry/Washers/Top_Load_Washer/Error_Codes_or_Flashing_Lights/Other_Error_Codes/oL_-_Error_Code) |
| kenmore-washer-ue | Kenmore front-load washers in the 796 family covered by the Sears code chart. [Sears PartsDirect Kenmore 796 front-load washer chart, UE](https://www.searspartsdirect.com/diy/error-codes/washer-repair/1234598/kenmore-796-model-front-load-washer/0582) |
| fisher-paykel-refrigerator-f2 | Fisher & Paykel column refrigerators covered by the manufacturer’s F-code table. Other cabinet families have their own fault tables. [Fisher & Paykel column refrigerator F-code categories and restart](https://www.fisherpaykel.com/us/support/articles/f-codes-displaying-on-column-refrigerator-ka0Jw000000Sq0UIAS/) |
| kenmore-oven-f3 | Kenmore 362-series freestanding ranges in the Sears fault table. Other Kenmore prefixes and F30 or F31 displays require their own chart. [Sears PartsDirect Kenmore 362-series range fault table, F3](https://www.searspartsdirect.com/diy/error-codes/range-repair/1234574-1235942arp/kenmore-362-model-freestanding-range/0582) |

The Frigidaire FGID2466QD0A, Kenmore 665, KitchenAid KDTE204DSS0 and Whirlpool refrigerator diagnostic guides identify the matching document or panel before readers consider a test. LG refrigerator reset now distinguishes the OFF display. The GE PVD28BYNFS, GE GFE26JYMFS and KitchenAid KDTM404KPS guides link to their manufacturers’ model pages. Their sources appear alongside the advice.

## December 9 declining-page recovery · UTC

The following six previously clicked guides had at least 100 impressions in the frozen window and lost clicks. Codex checked each change against the linked sources. Track this cohort separately from the pilot.

- lg-washer-ue · LG front-load washers and washer-dryer combinations covered by LG’s UE guide. Use the exact model when interpreting different lights or characters. [LG front-load washer UE guide](https://www.lg.com/us/support/help-library/lg-front-load-washer-how-to-resolve-a-ue-unbalanced-error-CT10000012-20154453962404)
- bosch-dishwasher-e22 · Bosch dishwashers using the US E22 or E-22 fault table. Use the full E-Nr to identify the correct filter assembly. [Bosch US dishwasher fault table, E22/E-22](https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/)
- lg-dryer-d90 · Vented LG dryers that list d90 in the model display guide. [LG USA dryer error list, d80/d90/d95](https://www.lg.com/us/support/help-library/lg-dryer-error-code-list-CT10000011-20152310891742)
- electrolux-washer-e51 · Electrolux ENV06 controls covered by diagnostic manual 599 70 32-47. Other platforms require their own alarm table. [Electrolux ENV06 diagnostic manual, E51 on page 35](https://tds.electrolux.com/others/599/703/247EN.PDF#page=35)
- samsung/refrigerator diagnostics · On a Family Hub refrigerator, Self Check displays current and past codes. On other panels, record the display and use the model-specific code guide. Samsung advises leaving an unexplained fault visible for diagnosis. [Samsung refrigerator error codes and Family Hub Self Check](https://www.samsung.com/us/support/troubleshoot/TSG10007315/)
- kenmore/washer diagnostics · A Kenmore vertical modular top-loader communicates saved faults through status lights. A 796 front-loader can show letter codes such as IE or UE. Identify the panel before trying a diagnostic sequence. [Sears PartsDirect vertical modular washer diagnostic light sequence](https://www.searspartsdirect.com/diy/article/how-to-display-error-codes-on-vertical-modular-washers-vmws-video)
