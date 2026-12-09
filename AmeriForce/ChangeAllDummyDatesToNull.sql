DECLARE @changecount int

BEGIN TRANSACTION ChangeDummyDates
 
 select count(*) from clients where client_profile_received = '1/1/1900 12:00:00 AM'
  set @changecount = (select count(*) from clients where client_profile_received = '1/1/1900 12:00:00 AM')

  update clients set client_profile_received = NULL where client_profile_received = '1/1/1900 12:00:00 AM'
 
 
  IF @changecount <> 4041
    BEGIN 
      ROLLBACK TRANSACTION ChangeDummyDates
      PRINT 'no match'
    END
  ELSE
    BEGIN
      COMMIT TRANSACTION ChangeDummyDates
      PRINT 'success'
    END

    
 select count(*) from clients where client_profile_received = '1/1/1900 12:00:00 AM'