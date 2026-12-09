select * from crmtasks where description like '%winter%'

select * from crmtasks where id=(select nextActivityid from contacts where id='00364-f41359b3cbed')

select * from crmtasks where ownerid='0054W00000C3copQAB' 
	--and whoid='0034W00002OPUDvQAP' 
	and activitydate>=CURRENT_TIMESTAMP

select * from contacts where lastname = 'coates' --id='0034W00002OPODIQA5'
