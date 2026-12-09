
$(document).ready(function () {

    var schedules;
    var employees;
    var chartNewUnassignedContacts;
    var chartFundedDealsYTD;
    var dataSource;
    var todaysDate = new Date();
    var appointmentContact;
    var chartTermSheetsPending;
    var chartGetContactsByRelationshipStatus;
    var chartGetContactsNeedingUpdate;
    var chartCurrentPipelineClients;
    var chartClientsFundedThisYear;
    var chartClientsFundedLastYear;
    var chartTop20ReferralSourcesPeople;
    var chartTop20ReferralSourcesCompanies;
    var chartLeaderboard_ClientsPreApprovedCurrentYTD;
    var chartLeaderboard_TotalClientsSubmittedToUWYTD;
    var chartLeaderboard_TotalClientsFundedYTDQty;
    var chartLeaderboard_TotalClientsFundedYTDAmount;

    // Researcher Dashboard vars
    var chartGetReferralPartnersNeedingEmail;
    var chartGetContactsUpdatedDaily;
    var chartGetContactsUpdatedWeekly;
    var chartGetContactsNeedingAMailingList;
    var chartGetContactsMissingRelationshipStatus;
    var chartGetNewContacts;
    var chartGetCompaniesWithoutCompanyType;
    var chartGetReferralPartnersAddedByResearcherCurrentYear;
    var chartGetCompaniesAddedByResearcherCurrentYear;

    // Underwriting Metrics Dashboard vars
    var chartPreApprovalTurnAroundTime;
    var chartGetLegalDocsReceiptTime;
    var chartGetUnderwritingProcessTime;
    var chartGetPortfolioProcessTime;
    var chartGetApprovalDecisionProcessTime;
    var chartTotalASFTurnaroundTime;
    var chartPostFundingProcessingUW;
    var chartPostFundingProcessingClientServices;
    var chartPostFundingProcessingManagementReview;
    var chartPostFundingTasksAllComplete;



    //#region BDO Dashboard JSON calls

    $(function GetUserInfo() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Home/GetUserInfo",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                employees = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetUserTasks() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Home/GetUserTasks",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                schedules = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetNewUnassignedContacts() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Home/GetNewUnassignedContacts",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartNewUnassignedContacts = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetDealsByLeadSourceYTD() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Home/GetDealsByLeadSourceYTD",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                dataSource = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetFundedDealsYTD() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Home/GetFundedDealsYTD",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartFundedDealsYTD = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetTermSheetsPending() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetMyTermSheetsPending",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartTermSheetsPending = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetContactsByRelationshipStatus() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetContactsByRelationshipStatus",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetContactsByRelationshipStatus = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetContactsNeedingUpdate() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetContactsNeedingUpdate",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetContactsNeedingUpdate = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetPipelineMyClientsInUnderwriting() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/PiplelineMyClientsInUnderwriting",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartCurrentPipelineClients = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetClientsFundedThisYear() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/ClientsFundedThisYear",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartClientsFundedThisYear = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    $(function GetClientsFundedLastYear() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/ClientsFundedLastYear",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartClientsFundedLastYear = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });


    $(function Top20ReferralSourcePeople() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/Top20ReferralSourcesPeople",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartTop20ReferralSourcesPeople = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });


    $(function Top20ReferralSourceCompanies() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/Top20ReferralSourcesCompanies",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartTop20ReferralSourcesCompanies = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });



    $(function Leaderboard_ClientsPreApprovedCurrentYTD() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/Leaderboard_ClientsPreApprovedCurrentYTD",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartLeaderboard_ClientsPreApprovedCurrentYTD = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });
    



    $(function Leaderboard_TotalClientsSubmittedToUWYTD() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/Leaderboard_TotalClientsSubmittedToUWYTD",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartLeaderboard_TotalClientsSubmittedToUWYTD = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function Leaderboard_TotalClientsFundedYTDQty() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/Leaderboard_TotalClientsFundedYTDQty",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartLeaderboard_TotalClientsFundedYTDQty = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function Leaderboard_TotalClientsFundedYTDAmount() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/Leaderboard_TotalClientsFundedYTDAmount",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartLeaderboard_TotalClientsFundedYTDAmount = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    //#endregion



    //#region Researcher Dashboard AJAX Calls


    $(function GetContactsNeedingUpdateAllBDOs() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetContactsNeedingUpdateAllBDOs",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetContactsNeedingUpdateAllBDOs = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });
    

    $(function GetReferralPartnersNeedingEmail() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetReferralPartnersNeedingEmail",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetReferralPartnersNeedingEmail = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });


    $(function GetContactsNeedingAMailingList() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetContactsNeedingAMailingList",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetContactsNeedingAMailingList = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });


    $(function GetContactsMissingRelationshipStatus() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetContactsMissingRelationshipStatus",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetContactsMissingRelationshipStatus = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });


    $(function GetNewContacts() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetNewContacts",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetNewContacts = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });
   


    $(function GetCompaniesWithoutType() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetCompaniesWithoutCompanyType",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetCompaniesWithoutCompanyType = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });



    $(function GetReferralPartnersAddedByResearcherCurrentYear() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetReferralPartnersAddedByResearcherCurrentYear",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetReferralPartnersAddedByResearcherCurrentYear = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });
   



    $(function GetCompaniesAddedByResearcherCurrentYear() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetCompaniesAddedByResearcherCurrentYear",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetCompaniesAddedByResearcherCurrentYear = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });


    $(function GetContactsUpdatedDaily() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetContactsUpdatedDaily",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetContactsUpdatedDaily = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });
    


    $(function GetContactsUpdatedWeekly() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetContactsUpdatedWeekly",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetContactsUpdatedWeekly = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });

    //#endregion



    //#region Underwriting Metrics Dashboard AJAX calls




    $(function PreApprovalTurnAroundTime() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/PreApprovalTurnAroundTime",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartPreApprovalTurnAroundTime = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function GetLegalDocsReceiptTime() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetLegalDocsReceiptTime",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetLegalDocsReceiptTime = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function GetUnderwritingProcessTime() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetUnderwritingProcessTime",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetUnderwritingProcessTime = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function GetPortfolioProcessTime() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetPortfolioProcessTime",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetPortfolioProcessTime = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function GetApprovalDecisionProcessTime() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetApprovalDecisionProcessTime",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartGetApprovalDecisionProcessTime = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function TotalASFTurnaroundTime() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/TotalASFTurnaroundTime",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartTotalASFTurnaroundTime = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function GetPostFundingProcessingUW() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetPostFundingProcessingUW",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartPostFundingProcessingUW = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });
    



    $(function GetPostFundingProcessingClientServices() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetPostFundingProcessingClientServices",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartPostFundingProcessingClientServices = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function GetPostFundingProcessingManagementReview() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetPostFundingProcessingManagementReview",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartPostFundingProcessingManagementReview = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });




    $(function GetPostFundingTasksAllComplete() {

        $.ajax({
            type: "POST",
            cache: false,
            async: false,
            url: "/Dashboard/GetPostFundingTasksAllComplete",
            data: {
                //OwnerID: ownerID
            },
            success: function (data) {
                chartPostFundingTasksAllComplete = data;
                console.log(data);
            },
            fail: function (data) {
                console.log(data);
            }
        });
    });



    //#endregion


    //#region Main Page Charts


    $(() => {
        $('.scheduler').dxScheduler({
           /* timeZone: 'America/Chicago',*/
            dataSource: schedules,
            views: ['week', 'month'],
            currentView: 'month',
            currentDate: todaysDate,
            firstDayOfWeek: 1,
            startDayHour: 1,
            endDayHour: 23,
            editing: {
                allowAdding: false,
                allowDeleting: false,
                allowUpdating: false,
                allowResizing: false,
                allowDragging: false,
            },
            showAllDayPanel: true,
            groups: ['employeeID'],
            resources: [
                {
                    fieldExpr: 'employeeID',
                    allowMultiple: false,
                    dataSource: employees,
                    label: 'Employee',
                },
            ], onAppointmentFormOpening: function (e) {
                e.popup.option('showTitle', true);
                e.popup.option('title', e.appointmentData.text ?
                    e.appointmentData.text :
                    'Create a new appointment');
                e.popup.option('contentTemplate', popupContentTemplate);
                appointmentContact = e.appointmentData;
            },
            //appointmentTooltipTemplate: function (model, index, element) {
            //    //element.append(`<div class='container-fluid'>`);
            //    //element.append(`<div class='row'>`);
            //    //element.append(`<div class='col-sm-9'><b>${model.appointmentData.text}</b><br>asfdasdfsad<br>asfdasdfsad<br>asfdasdfsad<br>asfdasdfsad</div>`);
            //    //element.append(`<div class='col-sm-3'>${model.appointmentData.taskIcon}</div>`);
            //    //element.append(`</div>`);
            //    //element.append(`</div>`);

            //    //element.append("<i>" + model.appointmentData.description + "<br>(" + model.appointmentData.startDate + ")</i>");
            //    //element.append("<p><img style='height: 80px' src='" + model.appointmentData.img + "' /></p>");
            //},
            dataCellTemplate(cellData, index, container) {
                const { employeeID } = cellData.groups;
                const apptDate = getCurrentEE(cellData.startDate.getDate(), employeeID);

                const wrapper = $('<div>')
                    .toggleClass(`employee-weekend-${employeeID}`, isWeekEnd(cellData.startDate)).appendTo(container)
                    .addClass(`employee-${employeeID}`)
                    .addClass('dx-template-wrapper');

                wrapper.append($('<div>')
                    .text(cellData.text)
                    .addClass(apptDate)
                    .addClass('day-cell'));
            },
            resourceCellTemplate(cellData) {
                const name = $('<div>')
                    .addClass('name')
                    .css({ backgroundColor: cellData.color })
                    .append($('<h2>')
                        .text(cellData.text));

                const avatar = $('<div>')
                    .addClass('avatar')
                    .html(`<img src=${cellData.data.avatar}>`)
                    .attr('title', cellData.text);

                const info = $('<div>')
                    .addClass('info')
                    .css({ color: cellData.color })
                    .html(`<br>Title: <b>${cellData.data.discipline}</b>`);

                return $('<div>').append([name, avatar, info]);
            },
        });

        function isWeekEnd(date) {
            const day = date.getDay();
            return day === 0 || day === 6;
        }

        function getCurrentEE(date, employeeID) {
            const result = (date + employeeID) % 3;
            const currentTraining = `training-background-${result}`;

            return currentTraining;
        }


        const popupContentTemplate = function () {
            var dateFormatted = formatDate(appointmentContact.startDate);
            return $('<div>').append(
                $(`<span><br>${appointmentContact.taskIcon}</span><br>`),
                $(`<span>${appointmentContact.taskType}</span><br>`),
                $(`<span>${dateFormatted}</span><br><br>`),
                $(`<span>Description: ${appointmentContact.description}</span><br><br>`),
                $(`<span><a href="${window.location.origin}/Contacts/Details/${appointmentContact.contactID}" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i> View Contact Info</a></span><br><br>`),
            );
        };

        function formatDate(incomingDate) {
            var d = new Date(incomingDate).toString('yyyy-MM-dd H:i:s')
            return d; 
        }

    });



    $(() => {
        $('#chart').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartNewUnassignedContacts,
            title: "New Contacts",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            }, 
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'New Contacts',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            },
        });
    });


    $(() => {
        $('#chart2').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartFundedDealsYTD,
            title: "Deals Funded YTD ($)",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Deal Amount',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `$${pointInfoAsCurrency}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            },
        });
    });


    //$(() => {
    //    $('#chart3').dxChart({
    //        dataSource: chartFundedDealsYTD,
    //        title: "Deals Funded YTD ($)",
    //        rotated: true,
    //        argumentAxis: {
    //            grid: {
    //                visible: true
    //            }
    //        },
    //        series: {
    //            argumentField: 'bdo',
    //            valueField: 'valueCount',
    //            name: 'Deal Amount',
    //            type: 'bar',
    //            color: '#ffaa66',
    //            showInLegend: false,
    //            label: {
    //                visible: true,
    //                backgroundColor: "#005eb8",
    //                customizeText: function (pointInfo) {
    //                    var pointInfoAsCurrency = formatMoney(pointInfo.value);
    //                    return `$${pointInfoAsCurrency}`;
    //                    //return pointInfo.argument + ': ' + pointInfoAsCurrency;
    //                },
    //                connector: {
    //                    visible: true
    //                }
    //            }
    //        },
    //    });
    //});



    $(() => {
        $('#chart3').dxPieChart({
            size: {
                height: 300,
            },
            palette: 'bright',
            dataSource,
            series: [
                {
                    argumentField: 'bdo',
                    valueField: 'valueCount',
                    showInLegend: false,
                    label: {
                        visible: true,
                        connector: {
                            visible: true,
                            width: 1,
                        },
                    },
                    //label: {
                    //    visible: true,
                    //    backgroundColor: "#005eb8",
                    //    customizeText: function (pointInfo) {
                    //        var pointInfoAsCurrency = formatMoney(pointInfo.value);
                    //        return `${pointInfo.argument} - $${pointInfoAsCurrency}`;
                    //        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    //    },
                    //    connector: {
                    //        visible: true
                    //    }
                    //},
                },
            ],
            title: 'Lead Sources YTD',
            export: {
                enabled: true,
            },
            //onPointClick(e) {
            //    const point = e.target;

            //    toggleVisibility(point);
            //},
            //onLegendClick(e) {
            //    const arg = e.target;

            //    toggleVisibility(this.getAllSeries()[0].getPointsByArg(arg)[0]);
            //},
        });

        function toggleVisibility(item) {
            if (item.isVisible()) {
                item.hide();
            } else {
                item.show();
            }
        }
    });

    //$(() => {
    //    $('#chart3').dxChart({
    //        dataSource: chartFundedDealsYTD,
    //        title: "YTD Leads",
    //        rotated: true,
    //        argumentAxis: {
    //            grid: {
    //                visible: true
    //            }
    //        },
    //        series: {
    //            argumentField: 'bdo',
    //            valueField: 'valueCount',
    //            name: 'Lead Count',
    //            type: 'bar',
    //            color: '#ffaa66',
    //        },
    //    });
    //});

    //const dataSource = [{
    //    bdo: 'Bill Herrington',
    //    valueCount: 3,
    //}, {
    //    bdo: 'Tuesday',
    //    valueCount: 2,
    //}, {
    //    bdo: 'Wednesday',
    //    valueCount: 3,
    //}, {
    //    bdo: 'Thursday',
    //    valueCount: 4,
    //}, {
    //    bdo: 'Friday',
    //    valueCount: 6,
    //}, {
    //    bdo: 'Saturday',
    //    valueCount: 11,
    //}, {
    //    bdo: 'Sunday',
    //    valueCount: 4,
    //    }];


    //#endregion


    //#region BDO Dashboard Charts


    $(() => {
        $('#chartTermSheetsPending').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartTermSheetsPending,
            title: "Term Sheets Pending ($)",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Amount',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `$${pointInfoAsCurrency}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            },
        });
    });








    $(() => {
        $('#chartGetContactsByRelationshipStatus').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetContactsByRelationshipStatus,
            title: "Contacts by Relationship Status",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Amount',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            },
        });
    });








    $(() => {
        $('#chartGetContactsNeedingUpdate').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetContactsNeedingUpdate,
            title: "Contacts Needing Update",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'label',
                valueField: 'value',
                name: 'Update(s) Needed',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });








    $(() => {
        $('#chartCurrentPipelineClients').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartCurrentPipelineClients,
            title: "Current Pipeline Clients",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Update(s) Needed',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `$${pointInfoAsCurrency}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });








    $(() => {
        $('#chartClientsFundedThisYear').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartClientsFundedThisYear,
            title: "Clients Funded This Year",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Update(s) Needed',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `$${pointInfoAsCurrency}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });









    $(() => {
        $('#chartClientsFundedLastYear').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartClientsFundedLastYear,
            title: "Clients Funded Last Year",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Clients Funded Last Year',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `$${pointInfoAsCurrency}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });










    $(() => {
        $('#chartTop20ReferralSourcesPeople').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartTop20ReferralSourcesPeople,
            title: "Top 20 Referral Sources (People)",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Top 20 Referral Sources (People)',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });










    $(() => {
        $('#chartTop20ReferralSourcesCompanies').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartTop20ReferralSourcesCompanies,
            title: "Top 20 Referral Sources (Companies)",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Top 20 Referral Sources (Companies)',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });











    $(() => {
        $('#chartLeaderboard_ClientsPreApprovedCurrentYTD').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartLeaderboard_ClientsPreApprovedCurrentYTD,
            title: "Leaderboard - Clients Pre-Approved YTD",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Leaderboard - Clients Pre-Approved YTD',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });











    $(() => {
        $('#chartLeaderboard_TotalClientsSubmittedToUWYTD').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartLeaderboard_TotalClientsSubmittedToUWYTD,
            title: "Leaderboard - Total Clients Submitted to UW YTD",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Leaderboard - Total Clients Submitted to UW YTD',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });











    $(() => {
        $('#chartLeaderboard_TotalClientsFundedYTDQty').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartLeaderboard_TotalClientsFundedYTDQty,
            title: "Leaderboard - Total Clients Funded YTD",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Leaderboard - Total Clients Funded YTD (#)',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });
    










    $(() => {
        $('#chartLeaderboard_TotalClientsFundedYTDAmount').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartLeaderboard_TotalClientsFundedYTDAmount,
            title: "Leaderboard - Total Clients Funded YTD",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Leaderboard - Total Clients Funded YTD ($)',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `$${pointInfoAsCurrency}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });


    //#endregion


    //#region Researcher Dashboard Charts


    $(() => {
        $('#chartGetContactsNeedingUpdateAllBDOs').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetContactsNeedingUpdateAllBDOs,
            title: "Contacts Needing Update(s) - All BDOs",
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Contacts Needing Update(s) - All BDOs',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });
    chartGetReferralPartnersNeedingEmail



    $(() => {
        $('#chartGetReferralPartnersNeedingEmail').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetReferralPartnersNeedingEmail,
            title: "Referral Partners Missing Email Address",
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Referral Partners Missing Email Address',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });





    $(() => {
        $('#chartGetContactsNeedingAMailingList').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetContactsNeedingAMailingList,
            title: "Contacts Needing a Mailing List",
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Contacts Needing a Mailing List',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });
    



    $(() => {
        $('#chartGetContactsMissingRelationshipStatus').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetContactsMissingRelationshipStatus,
            title: "Contacts Missing a Relationship Status",
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Contacts Missing a Relationship Status',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });




    $(() => {
        $('#chartGetNewContacts').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetNewContacts,
            title: 'Contacts w/ "New" Status',
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Contacts with "New" Status',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });
    




    $(() => {
        $('#chartGetCompaniesWithoutCompanyType').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetCompaniesWithoutCompanyType,
            title: 'Companies w/o Company Types',
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Companies w/o Company Types',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });





    $(() => {
        $('#chartGetReferralPartnersAddedByResearcherCurrentYear').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetReferralPartnersAddedByResearcherCurrentYear,
            title: 'Referral Partners Added By Researcher - Current Year',
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Referral Partners Added By Researcher - Current Year',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });





    $(() => {
        $('#chartGetCompaniesAddedByResearcherCurrentYear').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetCompaniesAddedByResearcherCurrentYear,
            title: 'Companies Added By Researcher - Current Year',
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Companies Added By Researcher - Current Year',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });







    $(() => {
        $('#chartGetContactsUpdatedDaily').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetContactsUpdatedDaily,
            title: "Contacts Updated By Researcher (Daily)",
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Contacts Updated By Researcher (Daily)',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });
    




    $(() => {
        $('#chartGetContactsUpdatedWeekly').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartGetContactsUpdatedWeekly,
            title: "Contacts Updated By Researcher (Last 7 Days)",
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Contacts Updated By Researcher (Last 7 Days)',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });

    //#endregion



    //#region Underwriting Metrics Dashboard Charts

    $(() => {
        $('#chartPreApprovalTurnAroundTime').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartPreApprovalTurnAroundTime,
            title: "Pre-Approval Turnaround Time",
            rotated: false,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'bdo',
                valueField: 'valueCount',
                name: 'Pre-Approval Turnaround Time',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });
    


    $(() => {
        $('#chartGetLegalDocsReceiptTime').dxChart({
            dataSource: chartGetLegalDocsReceiptTime,
            commonSeriesSettings: {
                argumentField: 'Quarter',
                type: 'bar',
                hoverMode: 'allArgumentPoints',
                selectionMode: 'allArgumentPoints',
                label: {
                    visible: true,
                    format: {
                        type: 'fixedPoint',
                        precision: 0,
                    },
                },
            },
            series: [
                { valueField: 'ABL', name: 'ABL' },
                { valueField: 'RealEstate', name: 'Real Estate' },
                { valueField: 'Factoring', name: 'Factoring' },
            ],
            title: 'Legal Docs Receipt Time',
            rotated: true,
            legend: {
                verticalAlignment: 'bottom',
                horizontalAlignment: 'center',
            },
            export: {
                enabled: true,
            },
            onPointClick(e) {
                e.target.select();
            },
        });
    });
    



    $(() => {
        $('#chartGetUnderwritingProcessTime').dxChart({
            dataSource: chartGetUnderwritingProcessTime,
            commonSeriesSettings: {
                argumentField: 'Quarter',
                type: 'bar',
                hoverMode: 'allArgumentPoints',
                selectionMode: 'allArgumentPoints',
                label: {
                    visible: true,
                    format: {
                        type: 'fixedPoint',
                        precision: 0,
                    },
                },
            },
            series: [
                { valueField: 'ABL', name: 'ABL' },
                { valueField: 'RealEstate', name: 'Real Estate' },
                { valueField: 'Factoring', name: 'Factoring' },
            ],
            title: 'Underwriting Process Time',
            rotated: true,
            legend: {
                verticalAlignment: 'bottom',
                horizontalAlignment: 'center',
            },
            export: {
                enabled: true,
            },
            onPointClick(e) {
                e.target.select();
            },
        });
    });




    $(() => {
        $('#chartGetPortfolioProcessTime').dxChart({
            dataSource: chartGetPortfolioProcessTime,
            commonSeriesSettings: {
                argumentField: 'Quarter',
                type: 'bar',
                hoverMode: 'allArgumentPoints',
                selectionMode: 'allArgumentPoints',
                label: {
                    visible: true,
                    format: {
                        type: 'fixedPoint',
                        precision: 0,
                    },
                },
            },
            series: [
                { valueField: 'ABL', name: 'ABL' },
                { valueField: 'RealEstate', name: 'Real Estate' },
                { valueField: 'Factoring', name: 'Factoring' },
            ],
            title: 'Portfolio Process Time',
            rotated: true,
            legend: {
                verticalAlignment: 'bottom',
                horizontalAlignment: 'center',
            },
            export: {
                enabled: true,
            },
            onPointClick(e) {
                e.target.select();
            },
        });
    });
   




    $(() => {
        $('#chartGetApprovalDecisionProcessTime').dxChart({
            dataSource: chartGetApprovalDecisionProcessTime,
            commonSeriesSettings: {
                argumentField: 'Quarter',
                type: 'bar',
                hoverMode: 'allArgumentPoints',
                selectionMode: 'allArgumentPoints',
                label: {
                    visible: true,
                    format: {
                        type: 'fixedPoint',
                        precision: 0,
                    },
                },
            },
            series: [
                { valueField: 'ABL', name: 'ABL' },
                { valueField: 'RealEstate', name: 'Real Estate' },
                { valueField: 'Factoring', name: 'Factoring' },
            ],
            title: 'Approval Decision Process Time',
            rotated: true,
            legend: {
                verticalAlignment: 'bottom',
                horizontalAlignment: 'center',
            },
            export: {
                enabled: true,
            },
            onPointClick(e) {
                e.target.select();
            },
        });
    });





    $(() => {
        $('#chartTotalASFTurnaroundTime').dxChart({
            dataSource: chartTotalASFTurnaroundTime,
            commonSeriesSettings: {
                argumentField: 'Quarter',
                type: 'bar',
                hoverMode: 'allArgumentPoints',
                selectionMode: 'allArgumentPoints',
                label: {
                    visible: true,
                    format: {
                        type: 'fixedPoint',
                        precision: 0,
                    },
                },
            },
            series: [
                { valueField: 'ABL', name: 'ABL' },
                { valueField: 'RealEstate', name: 'Real Estate' },
                { valueField: 'Factoring', name: 'Factoring' },
            ],
            title: 'Total ASF Turnaround Time',
            rotated: true,
            legend: {
                verticalAlignment: 'bottom',
                horizontalAlignment: 'center',
            },
            export: {
                enabled: true,
            },
            onPointClick(e) {
                e.target.select();
            },
        });
    });




    $(() => {
        $('#chartPostFundingProcessingUW').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartPostFundingProcessingUW,
            title: "Post Funding Process UW",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'label',
                valueField: 'value',
                name: 'Post Funding Process UW',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        //return pointInfoAsCurrency;
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });





    $(() => {
        $('#chartPostFundingProcessingClientServices').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartPostFundingProcessingClientServices,
            title: "Post Funding Process Client Services",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'label',
                valueField: 'value',
                name: 'Post Funding Process Client Services',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        //return pointInfoAsCurrency;
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });





    $(() => {
        $('#chartPostFundingProcessingManagementReview').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartPostFundingProcessingManagementReview,
            title: "Post Funding Process Management Review",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'label',
                valueField: 'value',
                name: 'Post Funding Process Management Review',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        //return pointInfoAsCurrency;
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });





    $(() => {
        $('#chartPostFundingTasksAllComplete').dxChart({
            size: {
                height: 300,
            },
            dataSource: chartPostFundingTasksAllComplete,
            title: "Post Funding Tasks All Complete",
            rotated: true,
            argumentAxis: {
                grid: {
                    visible: true
                }
            },
            series: {
                argumentField: 'label',
                valueField: 'value',
                name: 'Post Funding Tasks All Complete',
                type: 'bar',
                color: '#ffaa66',
                showInLegend: false,
                label: {
                    visible: true,
                    backgroundColor: "#005eb8",
                    customizeText: function (pointInfo) {
                        //var pointInfoAsCurrency = formatMoney(pointInfo.value);
                        //return pointInfoAsCurrency;
                        return `${pointInfo.value}`;
                        //return pointInfo.argument + ': ' + pointInfoAsCurrency;
                    },
                    connector: {
                        visible: true
                    }
                }
            }, onSeriesClick: function (info) {
                var clickedSeries = info.target;
                clickedSeries.select();
            },
            loadingIndicator: {
                show: true,
                text: "Loading..."
            }
        });
    });



    //#endregion


    function formatMoney(number) {
        return number.toLocaleString('en-US');
    }


});