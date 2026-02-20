<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PostController extends Controller
{
    public function index()
    {
        return Inertia::render('Blog/Index', [
            'posts' => Post::latest()->paginate(9),
        ]);
    }

    public function show($slug)
    {
        return Inertia::render('Blog/Show', [
            'post' => Post::where('slug', $slug)->firstOrFail(),
        ]);
    }
}
