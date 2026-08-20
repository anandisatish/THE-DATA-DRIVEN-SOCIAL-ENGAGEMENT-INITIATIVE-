import { generateDemoPostRecords } from '../src/services/mockData';
import fs from 'fs';
import path from 'path';

const records = generateDemoPostRecords();
const headers = Object.keys(records[0]);
const csvRows = [
  headers.join(','),
  ...records.map(row => headers.map(h => {
    const val = row[h];
    if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  }).join(','))
];

const outputPath = path.resolve('public/data/social_engagement_dataset_eda.csv');
fs.writeFileSync(outputPath, csvRows.join('\n'), 'utf-8');
console.log('Successfully generated public/data/social_engagement_dataset_eda.csv with', records.length, 'records.');
