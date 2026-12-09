
$(document).ready(function () {

    var contactGridData;

    // CONTACTS IN SPECIFIC STATES
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsInStatesGridData = $('#contactsInSpecificStatesGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetReferralPartnersInSpecificStates",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('Contacts');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Contacts.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'First Name',
                    dataField: 'FirstName',
                }, {
                    caption: 'Last Name',
                    dataField: 'LastName',
                },{
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'Mailing Street',
                    dataField: 'MailingStreet'
                }, {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                    groupIndex: 0,
                }, {
                    caption: 'Mailing Zip Code',
                    dataField: 'MailingPostalCode'
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                }, {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                }, {
                    caption: 'Opt Out',
                    dataField: 'OptOut',
                }, {
                    caption: 'Email Opt Out',
                    dataField: 'EmailOptOut',
                }, {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 50,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });
    });

  



    // CONTACTS NEEDING UPDATE
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        
    //}

        const contactsNeedingUpdatesData = $('#contactsNeedingUpdateGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetContactsNeedingUpdates",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('Contacts Needing Updates');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Contacts_Needing_Updates.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'First Name',
                    dataField: 'FirstName',
                }, {
                    caption: 'Last Name',
                    dataField: 'LastName',
                }, {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'Mailing Street',
                    dataField: 'MailingStreet'
                }, {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                }, {
                    caption: 'Mailing Zip Code',
                    dataField: 'MailingPostalCode'
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                }, {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                }, {
                    caption: 'Opt Out',
                    dataField: 'OptOut',
                }, {
                    caption: 'Email Opt Out',
                    dataField: 'EmailOptOut',
                }, {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                    groupIndex: 0,
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

    });





    // NEW UNASSIGNED CONTACTS
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsNewUnassigned = $('#contactsNewUnassignedGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetNewUnassignedContacts",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('New Unassigned Contacts');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'New_Unassigned_Contacts.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'First Name',
                    dataField: 'FirstName',
                }, {
                    caption: 'Last Name',
                    dataField: 'LastName',
                }, {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'Mailing Street',
                    dataField: 'MailingStreet'
                }, {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                }, {
                    caption: 'Mailing Zip Code',
                    dataField: 'MailingPostalCode'
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                }, {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                }, {
                    caption: 'Opt Out',
                    dataField: 'OptOut',
                }, {
                    caption: 'Email Opt Out',
                    dataField: 'EmailOptOut',
                }, {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                    groupIndex: 0,
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });
    });





    // ALL REFERRAL PARTNERS
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAllReferralPartners = $('#contactsAllReferralPartnersGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetAllReferralPartners",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('All Referral Partners');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'All_Referral_Partners.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'First Name',
                    dataField: 'FirstName',
                },
                {
                    caption: 'Last Name',
                    dataField: 'LastName',
                },  
                //{
                //    caption: 'Mailing Street',
                //    dataField: 'MailingStreet'
                //}, {
                //    caption: 'Mailing City',
                //    dataField: 'MailingCity'
                //}, {
                //    caption: 'Mailing State',
                //    dataField: 'MailingState',
                //}, {
                //    caption: 'Mailing Zip Code',
                //    dataField: 'MailingPostalCode'
                //}, {
                //    caption: 'Phone',
                //    dataField: 'Phone',
                //}, {
                //    caption: 'Mobile',
                //    dataField: 'Mobile',
                //},
                {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                }, {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                }, {
                    caption: 'Opt Out',
                    dataField: 'OptOut',
                }, {
                    caption: 'Email Opt Out',
                    dataField: 'EmailOptOut',
                }, {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                    //groupIndex: 0,
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        contactsAllReferralPartners.filter(['OwnerName', '=', 'Allison Billings']);

    });





    // ALL CONTACTS ENTERED BY RESEARCHERS
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAddedByResearchers = $('#contactsContactsAddedByResearchersGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetContactsAddedByResearchers",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('Contacts Added By Researchers');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Contacts_Added_By_Researchers.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'First Name',
                    dataField: 'FirstName',
                },
                {
                    caption: 'Last Name',
                    dataField: 'LastName',
                },
                {
                    caption: 'Mailing Street',
                    dataField: 'MailingStreet'
                }, {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                }, {
                    caption: 'Mailing Zip Code',
                    dataField: 'MailingPostalCode'
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                },
                {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                }, {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                },
                //{
                //    caption: 'Opt Out',
                //    dataField: 'OptOut',
                //}, {
                //    caption: 'Email Opt Out',
                //    dataField: 'EmailOptOut',
                //},
                {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                    //groupIndex: 0,
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

    });// ALL CONTACTS NEEDING MAILING LIST ASSIGNED
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAddedByResearchers = $('#contactsNeedingMailingListsAssignedGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetContactsNeedingMailingListAssigned",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('Contacts Needing Mailing Lists Assigned');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Contacts_Needing_Mailing_Lists_Assigned.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'First Name',
                    dataField: 'FirstName',
                },
                {
                    caption: 'Last Name',
                    dataField: 'LastName',
                },
                {
                    caption: 'Mailing Lists',
                    dataField: 'Mailing_Lists',
                },
                {
                    caption: 'Mailing Street',
                    dataField: 'MailingStreet'
                }, {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                }, {
                    caption: 'Mailing Zip Code',
                    dataField: 'MailingPostalCode'
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                },
                {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                }, {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                },
                //{
                //    caption: 'Opt Out',
                //    dataField: 'OptOut',
                //}, {
                //    caption: 'Email Opt Out',
                //    dataField: 'EmailOptOut',
                //},
                {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                    //groupIndex: 0,
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

    });





    // NEW CONTACTS BY BDO
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsNewUnassigned = $('#contactsNewByBDOGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetNewContactsByBDO",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('New Contacts By BDO');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'New_Contacts_By_BDO.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                },{
                    caption: 'First Name',
                    dataField: 'FirstName',
                }, {
                    caption: 'Last Name',
                    dataField: 'LastName',
                }, {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'Mailing Street',
                    dataField: 'MailingStreet'
                }, {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                }, {
                    caption: 'Mailing Zip Code',
                    dataField: 'MailingPostalCode'
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                },  {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                }, {
                    caption: 'Opt Out',
                    dataField: 'OptOut',
                }, {
                    caption: 'Email Opt Out',
                    dataField: 'EmailOptOut',
                }, {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                    groupIndex: 0,
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });
    });





    // CONTACTS NEEDING RELATIONSHIP STATUS
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsNewUnassigned = $('#contactsNeedingRelationshipStatusGrid').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/GetContactsNeedingRelationshipStatus",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('Contacts Needing Relationship Status');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Contacts_Needing_Relationship_Status.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [
                {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                }, {
                    caption: 'First Name',
                    dataField: 'FirstName',
                }, {
                    caption: 'Last Name',
                    dataField: 'LastName',
                }, {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'Mailing Street',
                    dataField: 'MailingStreet'
                }, {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                }, {
                    caption: 'Mailing Zip Code',
                    dataField: 'MailingPostalCode'
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                }, {
                    caption: 'Company Type',
                    dataField: 'CompanyType',
                }, {
                    caption: 'Opt Out',
                    dataField: 'OptOut',
                }, {
                    caption: 'Email Opt Out',
                    dataField: 'EmailOptOut',
                }, {
                    caption: 'Contact Owner',
                    dataField: 'OwnerName',
                    groupIndex: 0,
                }, {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });
    });





    // Andy - Contacts by Referral Source
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsByReferralSourceGrid_Andy = $('#contactsByReferralSourceGrid_Andy').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/ContactsByReferralSource_Andy",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('ContactsByReferralSource_Andy');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'ContactsByReferralSource_Andy.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Andy Allaire",
                groupIndex: 0,
                 }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                    groupIndex: 1,
                },{
                    caption: 'First Name',
                    dataField: 'FirstName',
                },
                {
                    caption: 'Last Name',
                    dataField: 'LastName',
                },
                {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                },
                {
                    caption: 'Created Date',
                    dataField: 'CreatedDate'
                },
                {
                    caption: 'Reassigned Date',
                    dataField: 'Reassigned_Date'
                },
                {
                    caption: 'Update Needed',
                    dataField: 'Update_Needed'
                }, ,
                {
                    caption: 'Update Needed Date',
                    dataField: 'Update_Needed_Date'
                },
                {
                    caption: 'Mailing City',
                    dataField: 'MailingCity'
                }, {
                    caption: 'Mailing State',
                    dataField: 'MailingState',
                }, {
                    caption: 'Mailing Country',
                    dataField: 'MailingCountry'
                }, 
                    {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Mobile',
                    dataField: 'Mobile',
                },
                {
                    caption: 'Email',
                    dataField: 'Email',
                },
                //{
                //    caption: 'Tag/Grade/Sort',
                //    dataField: 'Rating_Sort',
                //}, {
                //    caption: 'Relationship Status',
                //    dataField: 'Relationship_Status',
                //}, {
                //    caption: 'Company Type',
                //    dataField: 'CompanyType',
                //}, {
                //    caption: 'Opt Out',
                //    dataField: 'OptOut',
                //}, {
                //    caption: 'Email Opt Out',
                //    dataField: 'EmailOptOut',
                //},
                 {
                    dataField: 'Id',
                    caption: '',
                    allowSorting: false,
                    width: 100,
                    allowFiltering: false,
                    cellTemplate: function (container, options) {
                        $('<a>View</a>')
                            .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                        $("<span> | </span>")
                            .appendTo(container);
                        $('<a>Edit</a>')
                            .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                            .attr('target', '_self')
                            .appendTo(container);
                    }
                },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        }).filter(["Contact Owner", "contains", "Andy"]);

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });








    // Andy - Contacts by Tag/Grade/Sort
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsByTagGradeSortGrid_Andy = $('#contactsByTagGradeSort_Andy').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/ContactsByTagGradeSort_Andy",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('ContactsByTagGradeSource_Andy');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'ContactsByTagGradeSource_Andy.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Andy Allaire",
                groupIndex: 0,
            }, {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort',
                    groupIndex: 1,
                }, 
                {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                    filterOperations: ["contains", "="],
                    selectedFilterOperation: "contains",
                    filterValue: "Active",
                },
                {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'First Name',
                    dataField: 'FirstName',
                },
                {
                    caption: 'Last Name',
                    dataField: 'LastName',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                },
                {
                    caption: 'Company Type',
                    dataField: 'Company_Type'
                },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });











    // Allison - Contacts by Tag/Grade/Sort
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsByTagGradeSortGrid_Allison = $('#contactsByTagGradeSort_Allison').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/ContactsByTagGradeSort_Allison",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('ContactsByTagGradeSort_Allison');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'ContactsByTagGradeSort_Allison.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Allison Billings",
                groupIndex: 0,
            }, {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort',
                groupIndex: 1,
            },
            {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Active",
            },
            {
                caption: 'Company Name',
                dataField: 'CompanyName'
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
            }, {
                caption: 'Email',
                dataField: 'Email',
            },
            {
                caption: 'Company Type',
                dataField: 'Company_Type'
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });
















    // Courtney - All Contacts by Tag/Grade/Sort
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAllGrid_Courtney = $('#contactsAll_Courtney').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/ContactsByTagGradeSort_Courtney",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('AllContacts_Courtney');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'AllContacts_Courtney.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Courtney Mark",
                groupIndex: 0,
            }, {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort',
                groupIndex: 1,
            },
            {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
            },
            {
                caption: 'Company Name',
                dataField: 'CompanyName'
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
            }, {
                caption: 'Email',
                dataField: 'Email',
            },
            {
                caption: 'Company Type',
                dataField: 'Company_Type'
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });











    // Lori - All Contacts by Tag/Grade/Sort
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAll_LoriGrid_Courtney = $('#contactsAll_Lori').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/ContactsByTagGradeSort_Lori",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('AllContacts_Courtney');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'AllContacts_Courtney.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Lori Lemuel",
                groupIndex: 0,
            }, {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort',
                groupIndex: 1,
            },
            {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
            },
            {
                caption: 'Company Name',
                dataField: 'CompanyName'
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
            }, {
                caption: 'Email',
                dataField: 'Email',
            },
            {
                caption: 'Company Type',
                dataField: 'Company_Type'
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });











    // Randy - All Contacts by Tag/Grade/Sort
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAll_LoriGrid_Courtney = $('#contactsAll_Randy').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/ContactsByTagGradeSort_Randy",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('AllContacts_Randy');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'AllContacts_Randy.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Lori Lemuel",
                groupIndex: 0,
            }, {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort',
                groupIndex: 1,
            },
            {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
            },
            {
                caption: 'Company Name',
                dataField: 'CompanyName'
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
            }, {
                caption: 'Email',
                dataField: 'Email',
            },
            {
                caption: 'Company Type',
                dataField: 'Company_Type'
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });













    // Bill - A Contacts
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAll_LoriGrid_Courtney = $('#aContacts_Bill').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/AContacts_Bill",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('A_Contacts_Bill');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'A_Contacts_Bill.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                dataType: "string",
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Bill Herrington",
                groupIndex: 0,
            }, {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort',
                dataType: "string",
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "A",
            },
            {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
                dataType: "string",
            },
            {
                caption: 'Company Name',
                dataField: 'CompanyName',
                dataType: "string",
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
                dataType: "string",
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
                dataType: "string",
            }, {
                caption: 'Email',
                dataField: 'Email',
                dataType: "string",
            },
            {
                caption: 'Company Type',
                dataField: 'Company_Type',
                dataType: "string",
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                dataType: "string",
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });













    // Bill - B Contacts
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAll_LoriGrid_Courtney = $('#bContacts_Bill').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/BContacts_Bill",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('B_Contacts_Bill');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'B_Contacts_Bill.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Bill Herrington",
                groupIndex: 0,
            }, {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "B",
            },
            {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
            },
            {
                caption: 'Company Name',
                dataField: 'CompanyName'
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
            }, {
                caption: 'Email',
                dataField: 'Email',
            },
            {
                caption: 'Company Type',
                dataField: 'Company_Type'
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });













    // Bill - All Contacts
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsAll_LoriGrid_Courtney = $('#allContacts_Bill').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/AllContacts_Bill",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('All_Contacts_Bill');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'All_Contacts_Bill.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Bill Herrington",
                groupIndex: 0,
            }, {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort',
                groupIndex: 1,
            },
            {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
            },
            {
                caption: 'Company Name',
                dataField: 'CompanyName'
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
            }, {
                caption: 'Email',
                dataField: 'Email',
            },
            {
                caption: 'Company Type',
                dataField: 'Company_Type'
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });









    // Andy - Contacts Upcoming Tasks
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsByTagGradeSort_Andy = $('#contactsUpcomingTasksGrid_Andy').dxDataGrid({
            dataSource: window.location.origin + "api/ContactsDevExtremeAPI/UpcomingTasks_Andy",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('ContactsByReferralSource_Andy');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'ContactsByReferralSource_Andy.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Andy Allaire",
                groupIndex: 0,
            },{
                caption: 'Mailing City',
                dataField: 'MailingCity'
                }, {
                    caption: 'Task Date',
                    dataField: 'ActivityDate'
                },
                {
                    caption: 'Description',
                    dataField: 'ActivityDescription'
                }, {
                    caption: 'Company Name',
                    dataField: 'CompanyName'
                }, {
                    caption: 'First Name',
                    dataField: 'FirstName',
                },
                {
                    caption: 'Last Name',
                    dataField: 'LastName',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                },
                {
                    caption: 'Tag/Grade/Sort',
                    dataField: 'Rating_Sort'
                }, {
                    caption: 'Relationship Status',
                    dataField: 'Relationship_Status',
                    //groupIndex: 1,
                },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });









    // Allison - Contacts Upcoming Tasks
    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const contactsByTagGradeSort_Andy = $('#contactsUpcomingTasksGrid_Allison').dxDataGrid({
            dataSource: window.location.origin + "/api/ContactsDevExtremeAPI/UpcomingTasks_Allison",
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: true,
            },
            groupPanel: {
                visible: true,
            },
            selection: {
                mode: 'multiple',
            },
            hoverStateEnabled: true,
            export: {
                enabled: true,
                allowExportSelectedData: true,
            },
            onExporting(e) {
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('ContactsByReferralSource_Allison');

                DevExpress.excelExporter.exportDataGrid({
                    worksheet: worksheet,
                    component: e.component,
                    autoFilterEnabled: true,
                }).then(() => {
                    workbook.xlsx.writeBuffer().then((buffer) => {
                        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'ContactsByReferralSource_Allison.xlsx');
                    });
                });
                e.cancel = true;
            },
            columns: [{
                caption: 'Contact Owner',
                dataField: 'OwnerName',
                filterOperations: ["contains", "="],
                selectedFilterOperation: "contains",
                filterValue: "Allison Billings",
                groupIndex: 0,
            }, {
                caption: 'Mailing City',
                dataField: 'MailingCity'
            }, {
                caption: 'Task Date',
                dataField: 'ActivityDate'
            },
            {
                caption: 'Description',
                dataField: 'ActivityDescription'
            }, {
                caption: 'Company Name',
                dataField: 'CompanyName'
            }, {
                caption: 'First Name',
                dataField: 'FirstName',
            },
            {
                caption: 'Last Name',
                dataField: 'LastName',
            }, {
                caption: 'Email',
                dataField: 'Email',
            },
            {
                caption: 'Tag/Grade/Sort',
                dataField: 'Rating_Sort'
            }, {
                caption: 'Relationship Status',
                dataField: 'Relationship_Status',
                //groupIndex: 1,
            },
            //{
            //    caption: 'Update Needed Date',
            //    dataField: 'Update_Needed_Date'
            //},
            //{
            //    caption: 'Mailing City',
            //    dataField: 'MailingCity'
            //}, {
            //    caption: 'Mailing State',
            //    dataField: 'MailingState',
            //}, {
            //    caption: 'Mailing Country',
            //    dataField: 'MailingCountry'
            //},
            //{
            //    caption: 'Phone',
            //    dataField: 'Phone',
            //}, {
            //    caption: 'Mobile',
            //    dataField: 'Mobile',
            //},
            //{
            //    caption: 'Tag/Grade/Sort',
            //    dataField: 'Rating_Sort',
            //}, {
            //    caption: 'Relationship Status',
            //    dataField: 'Relationship_Status',
            //}, {
            //    caption: 'Company Type',
            //    dataField: 'CompanyType',
            //}, {
            //    caption: 'Opt Out',
            //    dataField: 'OptOut',
            //}, {
            //    caption: 'Email Opt Out',
            //    dataField: 'EmailOptOut',
            //},
            {
                dataField: 'Id',
                caption: '',
                allowSorting: false,
                width: 100,
                allowFiltering: false,
                cellTemplate: function (container, options) {
                    $('<a>View</a>')
                        .attr('href', window.location.origin + "/Contacts/Details/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                    $("<span> | </span>")
                        .appendTo(container);
                    $('<a>Edit</a>')
                        .attr('href', window.location.origin + "/Contacts/Edit/" + options.value)
                        .attr('target', '_self')
                        .appendTo(container);
                }
            },
            ],
            summary: {
                totalItems: [{
                    column: 'Id',
                    summaryType: 'count',
                }],
            },
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 10,
            },
            pager: {
                visible: true,
                allowedPageSizes: [5, 10, 25, 50, 100, 200, 'all'],
                showPageSizeSelector: true,
                showInfo: true,
                showNavigationButtons: true,
            },
        });

        //contactsByReferralSourceGrid_Andy.filter(['OwnerName', '=', 'Andy Allaire']);

    });













    function getGroupCount(groupField) {
        return DevExpress.data.query(contactGridData)
            .groupBy(groupField)
            .toArray().length;
    }


});