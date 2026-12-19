<template>
    <InfoPage
      title="Size Guide"
      subtitle="Find the right fit for clothing, footwear, and accessories."
    >
      <h2>Clothing sizes</h2>
      <p>
        Our sizing follows standard international measurements. If you're between sizes,
        we recommend sizing up for a more comfortable fit.
      </p>
  
      <h3>Men's clothing</h3>
      <div class="not-prose my-6 overflow-x-auto">
        <table class="w-full min-w-[500px] border-collapse text-[13px]">
          <thead>
            <tr class="border-b-2 border-[#E5E7EB] dark:border-[#2E3548]">
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Size</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Chest (cm)</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Waist (cm)</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">EU</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">US</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in menSizes" :key="row.size" class="border-b border-[#F3F4F6] dark:border-[#1B202E]">
              <td class="py-3 font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ row.size }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.chest }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.waist }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.eu }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.us }}</td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <h3>Women's clothing</h3>
      <div class="not-prose my-6 overflow-x-auto">
        <table class="w-full min-w-[500px] border-collapse text-[13px]">
          <thead>
            <tr class="border-b-2 border-[#E5E7EB] dark:border-[#2E3548]">
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Size</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Bust (cm)</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Waist (cm)</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">EU</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">US</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in womenSizes" :key="row.size" class="border-b border-[#F3F4F6] dark:border-[#1B202E]">
              <td class="py-3 font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ row.size }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.bust }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.waist }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.eu }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.us }}</td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <h2>Footwear sizes</h2>
      <div class="not-prose my-6 overflow-x-auto">
        <table class="w-full min-w-[400px] border-collapse text-[13px]">
          <thead>
            <tr class="border-b-2 border-[#E5E7EB] dark:border-[#2E3548]">
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">EU</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">UK</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">US (M)</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">US (W)</th>
              <th class="pb-3 text-left font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Foot (cm)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in shoeSizes" :key="row.eu" class="border-b border-[#F3F4F6] dark:border-[#1B202E]">
              <td class="py-3 font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ row.eu }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.uk }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.usM }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.usW }}</td>
              <td class="py-3 text-[#475569] dark:text-[#94A3B8]">{{ row.foot }}</td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <h2>How to measure</h2>
  
      <h3>Chest / Bust</h3>
      <p>
        Measure around the fullest part of your chest, keeping the tape horizontal
        and snug but not tight.
      </p>
  
      <h3>Waist</h3>
      <p>
        Measure around your natural waistline (usually just above the belly button),
        keeping the tape slightly loose.
      </p>
  
      <h3>Foot length</h3>
      <p>
        Stand on a piece of paper with your heel against a wall. Mark the tip of your
        longest toe. Measure the distance in centimeters — that's your foot length.
      </p>
  
      <h2>Fit tips</h2>
      <ul>
        <li>Between sizes? Size up for a more comfortable fit</li>
        <li>Check the product page for fit notes (runs small/large)</li>
        <li>Read customer reviews — many mention whether items run true to size</li>
        <li>Contact us if you're unsure — we're happy to help</li>
      </ul>
    </InfoPage>
  </template>
  
  <script setup>
  const menSizes = [
    { size: 'S',  chest: '88–94',  waist: '76–81',  eu: '46', us: '36' },
    { size: 'M',  chest: '96–102', waist: '81–86',  eu: '48', us: '38' },
    { size: 'L',  chest: '102–108',waist: '86–94',  eu: '50', us: '40' },
    { size: 'XL', chest: '108–116',waist: '94–102', eu: '52', us: '42' },
    { size: 'XXL',chest: '116–124',waist: '102–112',eu: '54', us: '44' }
  ]
  
  const womenSizes = [
    { size: 'XS', bust: '80–84',  waist: '60–64',  eu: '32', us: '0' },
    { size: 'S',  bust: '84–88',  waist: '64–68',  eu: '34', us: '2' },
    { size: 'M',  bust: '88–94',  waist: '68–74',  eu: '36', us: '4' },
    { size: 'L',  bust: '94–100', waist: '74–80',  eu: '38', us: '6' },
    { size: 'XL', bust: '100–108',waist: '80–88',  eu: '40', us: '8' }
  ]
  
  const shoeSizes = [
    { eu: '36', uk: '3',   usM: '4',   usW: '5.5', foot: '22.5' },
    { eu: '37', uk: '4',   usM: '5',   usW: '6.5', foot: '23.5' },
    { eu: '38', uk: '5',   usM: '6',   usW: '7.5', foot: '24' },
    { eu: '39', uk: '6',   usM: '7',   usW: '8.5', foot: '25' },
    { eu: '40', uk: '7',   usM: '8',   usW: '9.5', foot: '25.5' },
    { eu: '41', uk: '7.5', usM: '8.5', usW: '10',  foot: '26.5' },
    { eu: '42', uk: '8',   usM: '9',   usW: '10.5',foot: '27' },
    { eu: '43', uk: '9',   usM: '10',  usW: '11.5',foot: '27.5' },
    { eu: '44', uk: '10',  usM: '11',  usW: '12.5',foot: '28.5' }
  ]
  </script>