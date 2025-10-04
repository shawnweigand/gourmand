Top-down food photography of {{ $dishName }}.
@if(!empty($previousStep))
The previous step was “{{ $previousStep['title'] }}”:
    {{ implode(' ', $previousStep['substeps']) }}.
@endif

This step is “{{ $currentStep['title'] }}”:
    {{ implode(' ', $currentStep['substeps']) }}.

Show only the actions from the current step,
with the dish reflecting progress from the previous step.
Use the same cookware, kitchen surface, and lighting across all steps.
Do not include extra ingredients or tools outside this step.
Natural daylight, sharp focus, appetizing and realistic colors,
clean presentation.
