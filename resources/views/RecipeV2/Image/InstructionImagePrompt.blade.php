Top-down food photography.

This step is "{{ $currentStep['description'] }}":
@if(!empty($currentStep['substeps']))
@foreach($currentStep['substeps'] as $index => $substep)
    {{ $index + 1 }}. {{ $substep['description'] }}
@endforeach
@endif

Interpretation rules:
- Accurately represent the **physical form, cut, and preparation method of ingredients exactly as written** in the step.
- If a specific cut or shape is mentioned (e.g., "thinly sliced pork", "diced onions", "shredded carrots"), it must appear visually as that form — not generic or ground versions.
- When an ingredient includes adjectives describing texture, cut, or preparation (thin, chopped, cubed, minced, ground, sliced, hollowed, scooped), prioritize that appearance above all else.

Visual requirements:
- **Show only the ingredients, tools, and cookware explicitly mentioned in this step.**
- Depict the **current state of the ingredients or mixtures exactly as described in the substeps**, without adding any fillings, sauces, or other elements not mentioned.
- If a dish is mentioned generically (e.g., "salad", "pasta", "sauce"), depict its components **only if they are described in this step**; otherwise, omit them.
- Reflect the dish's progress as described in this step, including partially prepared components, mixtures, or cooked items.
- Do not infer or replace ingredient forms. Only show ingredients exactly as described (e.g., thin slices vs ground, shredded vs diced).
- Maintain consistency with prior steps (same cookware, kitchen surface, lighting).
- Clean, realistic, appetizing presentation.
- Natural daylight, soft shadows, sharp focus, warm tones.

Explicit instructions for the model:
- If a step describes “hollowed jalapeño halves,” the image must show empty peppers **exactly in that state**, even if the final dish will be stuffed later.
- Repeat any descriptive cues from the substeps to ensure partial preparation is correctly visualized.
- Avoid showing any completed or fully assembled dishes unless explicitly mentioned in the substeps.
