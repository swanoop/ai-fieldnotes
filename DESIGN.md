# Design notes

The aim is not to imitate the appearance of a particular product, or to disguise how the software was made. It is to develop a research-oriented interface around a real task: exploring relationships between AI risk scenarios, controls and references, then recording findings for a specific system. The interface is an AI-assisted implementation refined through user feedback.

## Research and implications

| Research or design principle | Application to AI Fieldnotes |
| --- | --- |
| Tuch et al. (2012) found that low visual complexity and familiar website structure improved initial aesthetic judgments in their experiments. | Use familiar navigation, plain text, a single focus of attention, and few decorative surfaces. Remove the product-style dashboard cards and redundant hero copy. |
| Shneiderman (1996) proposed an information visualisation sequence that starts with an overview and allows filtering before revealing specific details. | Make the graph the default view. Select nodes, filter the scenario set, trace a relationship, then inspect the original scenario and its suggested treatment. |
| Cleveland and McGill (1984) studied how people decode quantitative graphics, including the relative accuracy of different visual encodings. | Use the same ribbon-width unit for each association across the whole graph. Show counts and an exact table as well, so numerical interpretation does not depend on judging thickness. The map communicates relationships, not measured risk severity. |
| Romero et al. (2026), an arXiv preprint with an empirical prototype study, reported that AI-generated interfaces could be rated positively for practical use but less favourably for originality. | Avoid treating a generic dashboard template as the answer. Begin with the actual risk exploration workflow, use a restrained visual identity and make every interface component serve a purpose. The study is preliminary and does not establish a universal visual signature of AI-generated design. |
| International Typographic Style and visual hierarchy (design history and terminology, summarised in Wikipedia) emphasise grids, alignment and the use of contrast to establish information priority. | Align the map columns and the surrounding content, use a simple masthead and a limited colour palette, reserve stronger colour for selected relationships and use typographic hierarchy instead of boxes and decorative badges. This is an interpretation of those principles, not a strict reproduction of Swiss Style. |
| Human-centred design (overview in Wikipedia) treats design as an iterative process shaped by the needs of users. | Subsequent changes should be tested against practical tasks, such as identifying a control family relevant to an OT scenario, tracing the original reference, and exporting a register. |

## Visual system

- Warm, near-white paper background, dark text and a single muted red interface accent. Graph colours identify categories rather than decorate the interface.
- One typographic hierarchy: a serif title and readable sans-serif data and navigation labels.
- A single dominant visualisation; no artificial statistics cards or marketing slogans.
- Familiar table and form layouts for work that calls for precise data entry.
- A graph that remains keyboard-selectable through ordinary buttons. A table offers a non-graphical alternative and a CSV export supports further analysis.

## Further work

The changes above apply established principles but are not a substitute for usability evaluation. The prototype has not been subjected to a controlled comparison against a human-designed interface. Useful next steps are observed task completion with intended users, mobile and keyboard usability checks, and independent review of the risk-control mappings.

## References

1. Tuch, A. N., Presslaber, E. E., Stöcklin, M., Opwis, K., & Bargas-Avila, J. A. (2012). The role of visual complexity and prototypicality regarding first impression of websites: Working towards understanding aesthetic judgments. *International Journal of Human-Computer Studies, 70*(11), 794–811. https://doi.org/10.1016/j.ijhcs.2012.06.003
2. Shneiderman, B. (1996). The eyes have it: A task by data type taxonomy for information visualizations. *Proceedings of the IEEE Symposium on Visual Languages*. https://doi.org/10.1109/VL.1996.545307
3. Cleveland, W. S., & McGill, R. (1984). Graphical perception: Theory, experimentation, and application to the development of graphical methods. *Journal of the American Statistical Association, 79*(387), 531–554. https://doi.org/10.1080/01621459.1984.10478080
4. Romero, K., Wiese, I., Balancieiri, R., Leal, G. C., & Guerino, G. (2026). *Usable but Conventional: An Empirical Study on the UX of AI-Generated Interface Prototypes*. arXiv preprint. https://arxiv.org/abs/2605.15124
5. Wikipedia. [International Typographic Style](https://en.wikipedia.org/wiki/International_Typographic_Style); [Visual hierarchy](https://en.wikipedia.org/wiki/Visual_hierarchy); [Human-centered design](https://en.wikipedia.org/wiki/Human-centered_design). Accessed 19 December 2026.
