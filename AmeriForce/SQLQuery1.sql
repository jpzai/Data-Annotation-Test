select * from aspnetusers where firstName='Sinda' -- Id='003b7-9419a982ca03'

select ownerid, count(ownerid) from contacts where upper(relationship_status)='NEW'
	group by ownerid

	
select c.ownerid, * from contacts c where upper(relationship_status)='NEW' order by c.ownerid

select createdby, count(createdby) from companies where companytype is null or companytype = '' group by createdby

select companies.CompanyType, * from contacts 
	inner join companies on companies.Id = contacts.AccountId 
	where contacts.createdbyid = '0054W00000C3cWHQAZ' and contacts.createddate >= '01/01/2022'


select * from clients where LastModifiedDate > '01/01/2021' and Legal_Docs_Received is not null and Legal_Docs_Issued is not null and  id='0064W00000xjWi1QAE'

update clients set Legal_Docs_Issued = '01/10/2022', Legal_Docs_Received = '01/20/2022' where id='0064W00000xjWi1QAE'

select * from clients where  Legal_Docs_Received is not null and Legal_Docs_Issued is not null and  id='0064W00000xjWi1QAE'

