select distinct(ownerid), a.LastName from contacts
	inner join aspnetusers a on contacts.owneriD = a.Id