<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Home page with hero, promo and products
Route::get('/', function () {
    return Inertia::render('Home');
});

// Products listing page
Route::get('/products', function () {
    return Inertia::render('Products/Index');
});

// Single product detail page
// The page receives the ID parameter as a prop.  The Vue component looks up the product in the
// client‑side data store (resources/js/data/products.ts) using this ID.
Route::get('/product/{id}', function (string $id) {
    return Inertia::render('Products/Show', [
        'id' => $id,
    ]);
});

// Static checkout page
Route::get('/checkout', function () {
    return Inertia::render('Checkout');
});

// Static sign‑in page (no real auth yet)
Route::get('/signin', function () {
    return Inertia::render('Auth/SignIn');
});