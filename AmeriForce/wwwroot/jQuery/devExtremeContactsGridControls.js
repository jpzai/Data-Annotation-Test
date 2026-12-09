
$(document).ready(function () {

    const statuses = ['All',
        'Referral Source',
        'Competitor',
        'Amerisource',
        'Client - Active',
        'Client - ZZ',
        'Prospect',
        'Referral Partner'];

    var contactGridData;

    $(function GetContactInfo() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Contacts/GetContactChartInfo",
            data: {

            },
            success: function (data) {
                contactGridData = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(() => {
        //$('#selectStatus').dxSelectBox({
        //    dataSource: statuses,
        //    value: statuses[0],
        //    onValueChanged(data) {
        //        if (data.value === 'All') { companyGrid.clearFilter(); } else { companyGrid.filter(['companytype', '=', data.value]); }
        //    },
        //});
        const companyGrid = $('#contactsIndexGrid').dxDataGrid({
            dataSource: contactGridData,
            loadPanel: {
                enabled: true,
                height: 300,
                width: 300,
            },
            filterRow: { visible: true },
            filterPanel: { visible: true },
            headerFilter: { visible: true },
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            grouping: {
                autoExpandAll: false,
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
            onCellPrepared: function (e) {
                if (e.rowType == "header") {
                    e.cellElement.addClass("adaptiveRowStyle");
                    e.cellElement.css('background-color', '#333');
                    e.cellElement.css('color', '#eee');
                }

                if (e.rowType == "filter") {

                    e.cellElement.css('background-color', '#D6EAF8');
                    e.cellElement.css('border-color', '#fff');

                    let filteredRow = e.element.find('.dx-datagrid-filter-row .dx-texteditor');

                    if (filteredRow.length > 0) {
                        let valInput;
                        $.each(filteredRow, function (ind, item) {
                            valInput = $(item).find('input');
                            if (valInput.attr('value') === "") {
                                valInput.removeClass('text-filter');
                                valInput.css('background-color', 'transparent');
                            }
                            else {
                                valInput.addClass('text-filter');
                                valInput.css('background-color', '#D6EAF8');
                            }
                        });
                    }
                }


                if (e.rowType == "group") {
                    e.cellElement.addClass("adaptiveRowStyle");
                    e.cellElement.css('background-color', '#666');
                    e.cellElement.css('color', '#fff');
                }
            },
            columns: [
                {
                    caption: 'Contact Name',
                    dataField: 'ContactName'
                },  {
                    caption: 'Company',
                    dataField: 'Company',
                }, {
                    caption: 'Owner',
                    dataField: 'OwnerName',
                    width: 200,
                }, {
                    caption: 'Grade',
                    dataField: 'Grade',
                    width:100,
                }, {
                    caption: 'Phone',
                    dataField: 'Phone',
                }, {
                    caption: 'Email',
                    dataField: 'Email',
                },{
                    dataField: 'ID',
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
            showBorders: true,
            showRowLines: true,
            rowAlternationEnabled: true,
            searchPanel: {
                visible: true,
                width: 240,
                placeholder: 'Search...',
            },
            paging: {
                pageSize: 5,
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

    function getGroupCount(groupField) {
        return DevExpress.data.query(companyGridData)
            .groupBy(groupField)
            .toArray().length;
    }


});