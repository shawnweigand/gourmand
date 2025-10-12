Top-down food photography
@if(!empty($previousStep))
The previous step was "{{ $previousStep['description'] }}":
@if(!empty($previousStep['substeps']))
@foreach($previousStep['substeps'] as $index => $substep)
    {{ $index + 1 }}. {{ $substep['description'] }}
@endforeach
@endif
@endif

This step is "{{ $currentStep['description'] }}":
@if(!empty($currentStep['substeps']))
@foreach($currentStep['substeps'] as $index => $substep)
    {{ $index + 1 }}. {{ $substep['description'] }}
@endforeach
@endif

Show only the actions from the current step, with the dish reflecting progress from the previous step.
Use the same cookware, kitchen surface, and lighting across all steps.
Do not include extra ingredients or tools outside this step.
Natural daylight, sharp focus, appetizing and realistic colors, clean presentation.
