select distinct(LinkedIn_Profile), count(LinkedIn_Profile) from contacts group by LinkedIn_Profile order by count(LinkedIn_Profile) desc

select firstName, lastName , id from contacts where direct_line = '(210) 651-5577'

select * from companies where id='0014W00002G4aj9QAB'