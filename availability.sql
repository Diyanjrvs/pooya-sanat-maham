-- Self-contained illustration with synthetic quantities. No tables are written.
SELECT sku, on_hand - reserved AS available,
       LEAST(requested, on_hand - reserved) AS from_stock,
       GREATEST(0, requested - (on_hand - reserved)) AS to_produce
FROM (
    SELECT 'room-90-raw' AS sku, 12 AS on_hand, 3 AS reserved, 14 AS requested
    UNION ALL SELECT 'service-75-primed', 10, 4, 2
) AS example_orders;
