<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Child extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'birth_date',
        'observations',
    ];

    protected $casts = [
        'birth_date' => 'date',
    ];

    public function parent()
    {
        return $this->belongsTo(User::class , 'user_id');
    }

    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }
}
