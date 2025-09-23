<?php

use App\Models\User;

test('guests are redirected to the login page', function () {
    $this->get('/menu')->assertRedirect('/login');
});

test('authenticated users can visit the menu', function () {
    $this->actingAs($user = User::factory()->create());

    $this->get('/menu')->assertOk();
});
