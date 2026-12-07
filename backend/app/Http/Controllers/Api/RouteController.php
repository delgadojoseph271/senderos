<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\GuideResource;
use App\Http\Resources\RouteResource;
use App\Models\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class RouteController extends Controller
{
    public function index(Request $request)
    {
        $query = Route::query()->with(['zone', 'category', 'images', 'guides']);

        if ($request->filled('zone')) {
            $query->whereHas('zone', fn ($q) => $q->where('slug', $request->zone));
        }

        if ($request->filled('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $request->category));
        }

        if ($request->filled('difficulty')) {
            $query->where('difficulty', $request->difficulty);
        }

        if ($request->filled('search')) {
            $term = '%'.$request->search.'%';
            $query->where(function ($q) use ($term) {
                $q->where('name', 'ilike', $term)
                    ->orWhere('description', 'ilike', $term);
            });
        }

        if (! $request->boolean('include_inactive')) {
            $query->where('is_active', true);
        }

        $routes = $query->orderBy('id')
            ->paginate($request->integer('per_page', 50));

        return RouteResource::collection($routes);
    }

    public function show(string $slug)
    {
        $route = Route::with(['zone', 'category', 'images', 'guides'])
            ->where('slug', $slug)
            ->firstOrFail();

        return new RouteResource($route);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'zone_id' => 'required|exists:zones,id',
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255',
            'description' => 'required|string',
            'difficulty' => 'required|in:fácil,moderado,difícil,experto',
            'duration_minutes' => 'required|integer|min:5',
            'distance_km' => 'required|numeric|min:0.1',
            'elevation_gain_m' => 'required|integer|min:0',
            'start_lat' => 'required|numeric',
            'start_lng' => 'required|numeric',
            'cover_image' => 'nullable|string',
            'tips' => 'nullable|array',
            'is_active' => 'nullable|boolean',
        ]);

        $baseSlug = $validated['slug'] ?? Str::slug($validated['name']);
        $slug = $baseSlug;
        $counter = 1;
        while (Route::where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$counter++;
        }
        $validated['slug'] = $slug;
        $validated['is_active'] = $validated['is_active'] ?? true;
        $validated['cover_image'] = $validated['cover_image'] ?: '/images/routes/sendero-los-quetzales.jpg';

        $route = Route::create($validated);

        if ($request->filled('guide_ids') && is_array($request->guide_ids)) {
            $route->guides()->sync($request->guide_ids);
        } else {
            $route->guides()->sync([1]);
        }

        return new RouteResource($route->load(['zone', 'category', 'images', 'guides']));
    }

    public function update(Request $request, int $id)
    {
        $route = Route::findOrFail($id);

        $validated = $request->validate([
            'zone_id' => 'sometimes|exists:zones,id',
            'category_id' => 'sometimes|exists:categories,id',
            'name' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'difficulty' => 'sometimes|in:fácil,moderado,difícil,experto',
            'duration_minutes' => 'sometimes|integer|min:5',
            'distance_km' => 'sometimes|numeric|min:0.1',
            'elevation_gain_m' => 'sometimes|integer|min:0',
            'start_lat' => 'sometimes|numeric',
            'start_lng' => 'sometimes|numeric',
            'cover_image' => 'nullable|string',
            'tips' => 'nullable|array',
            'is_active' => 'sometimes|boolean',
        ]);

        $route->update($validated);

        return new RouteResource($route->load(['zone', 'category', 'images', 'guides']));
    }

    public function destroy(int $id)
    {
        $route = Route::findOrFail($id);
        $route->delete();

        return response()->json(['message' => 'Ruta eliminada correctamente']);
    }

    public function guides(string $slug)
    {
        $route = Route::with('guides')
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return GuideResource::collection($route->guides);
    }
}
