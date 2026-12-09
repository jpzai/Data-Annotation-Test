select * from clients where id='0064W00001GHRU7QAP'

update clients
	set Client_Profile_In=null, Client_Profile_Out=null
		where id='0064W00001GHRU7QAP'


select * from contacts where id='0034W00003FDrDMQA1'


select cl.Id, c.Id, cl.ContactId, * from contacts c 
	inner join clients cl on cl.ContactId = c.Id

	select * from contacts


select co.Id, cl.CompanyId, * from companies co inner join clients cl on cl.CompanyId = co.Id

select count(*) from clients

select distinct(clients.CompanyId), count(clients.CompanyId) from clients group by clients.CompanyId order by count(clients.CompanyId) desc

select * from clients where companyId = '0014W00002G4d9iQAB'

select distinct(referring_company), count(referring_company) from clients where Referring_Company is not null group by Referring_Company order by count(referring_company) desc