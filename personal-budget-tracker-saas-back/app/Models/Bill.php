<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Bill extends Model
{
    //
    use HasFactory;

    protected $fillable = ['user_id','category_id','name','amount','due_date','status'];

    protected $appends = ['is_overdue'];

    public function getIsOverdueAttribute()
    {
        return $this->status === 'pending' && Carbon::parse($this->due_date)->isPast();
    }
    
    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo {
        return $this->belongsTo(Category::class);
    }
}
