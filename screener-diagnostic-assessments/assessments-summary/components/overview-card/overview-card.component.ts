import { Component, OnInit } from '@angular/core';
import { IMiniBarChart } from 'src/app/shared/components/mini-bar-chart/mini-bar-chart.model';

@Component({
  selector: 'app-overview-card',
  templateUrl: './overview-card.component.html',
  styleUrls: ['./overview-card.component.scss']
})
export class OverviewCardComponent  {

  constructor() { }

  
  datasetAssesssment = [
    {
      value: 8123,
      total: 13141
    },
     {
      value: 1524,
      total: 8148 
     }
  ]

  dataSet: IMiniBarChart[] = [
    {
      title: 'On Grade',
      value: 7441,
      color: '#0072EE',
    },
    {
      title: 'Below Grade',
      value: 700,
      color: '#9251AC',
    },
  ];

  dataSetPie= [
    {
      name: 'Exceeds',
      value: 10
    },
    {
      name: 'Meets',
      value: 20
    }, {
      name: 'Approaching',
      value: 30
    }, {
      name: 'Does Not Meet',
      value: 40
    },
  ];

  coloursPie= ["#3C8F25", "#EFA834", "#EE7421", "#CC333F"]
  
}
