<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
class Subscription extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'plan',
        'status',
        'started_at',
        'ended_at',
    ];

    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }

    public function payments(): HasMany {
        return $this->hasMany(Payment::class);
    }
}
