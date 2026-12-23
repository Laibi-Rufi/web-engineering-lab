# Lab 09 database notes

## Constraints

- Booking slot 999 was rejected by `bookings_slot_id_slots_id_fk`. A booking must refer to an existing office-hours slot.
- A second booking by the same student for Friday was rejected by `one_booking_per_student`. The same student cannot occupy two seats in one slot.
- Capacity zero was rejected by `capacity_positive`. Every slot must have at least one seat.

## Transactions

The booking function locks the slot while it counts existing bookings and inserts the new one. This keeps the seat check and insertion together. Monday has two seats, so the third request was refused.

The group transaction inserted Hina and Zara before attempting Bilal's invalid slot. The foreign key failure rolled back both earlier inserts, leaving zero Wednesday bookings.

## Query plans

The following plans were measured locally with 20,000 feedback rows.

### Before the index

```text
Seq Scan on feedback  (cost=0.00..437.00 rows=1 width=43) (actual time=87.282..94.081 rows=1.00 loops=1)
  Filter: (name = 'Student 12345'::text)
  Rows Removed by Filter: 19999
  Buffers: shared hit=373 dirtied=1 written=1
Planning:
  Buffers: shared hit=32
Planning Time: 5.638 ms
Execution Time: 94.511 ms
```

### After the index

```text
Index Scan using feedback_name_idx on feedback  (cost=0.29..8.30 rows=1 width=43) (actual time=0.888..0.950 rows=1.00 loops=1)
  Index Cond: (name = 'Student 12345'::text)
  Index Searches: 1
  Buffers: shared hit=3
Planning:
  Buffers: shared hit=14
Planning Time: 1.169 ms
Execution Time: 1.683 ms
```

The indexed lookup used fewer buffers and took 1.683 ms in this run, compared with 94.511 ms for the sequential scan. Timings can vary between runs.

## Query counts

Version A used 6 queries for five slots, with one additional query per slot. Version B used 1 relational query to fetch slots and bookings together.
