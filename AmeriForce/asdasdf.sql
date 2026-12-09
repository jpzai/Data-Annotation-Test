select * from clients where id='0064W00000yGNT9QAO'

update clients set UW_Hands_over_for_First_Review = NULL WHERE ID='0064W00000yGNT9QAO'

select REFERRING_CONTACT, * from clients where id='0064W00000yGNT9QAO'



SELECT distinct(c.Referring_Contact), count(c.referring_contact) FROM CONTACTS c group by referring_contact ORDER BY count(referring_contact) DESC

select * from contacts where id='0034W00002OPX3iQAH'


select Phone, * from contacts