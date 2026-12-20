<?php
declare(strict_types=1);

// Example only. Real reservations require a database transaction.
function splitDemand(int $onHand, int $reserved, int $requested): array
{
    if ($onHand < 0 || $reserved < 0 || $reserved > $onHand || $requested < 1) {
        throw new InvalidArgumentException('Check stock and requested quantity');
    }
    $available = $onHand - $reserved;
    $fromStock = min($requested, $available);
    return [
        'available' => $available,
        'from_stock' => $fromStock,
        'to_produce' => $requested - $fromStock,
    ];
}

if (PHP_SAPI === 'cli') {
    echo json_encode(splitDemand(12, 3, 14), JSON_THROW_ON_ERROR), PHP_EOL;
}
