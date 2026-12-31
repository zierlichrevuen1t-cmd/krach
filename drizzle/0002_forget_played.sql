-- Discard previously scored cards without changing indices in active rooms.
UPDATE rooms
SET data = json_set(data, '$.deck', json((
  SELECT json_group_array(
    CASE WHEN slot.key < json_array_length(rooms.data, '$.log')
         THEN NULL ELSE slot.value END
  )
  FROM json_each(rooms.data, '$.deck') AS slot
)))
WHERE json_array_length(data, '$.log') > 0;
