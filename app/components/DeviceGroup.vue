<script setup lang="ts">
// The hero illustration: a laptop, tablet and phone running Fluve.
// Drawn once as wireframes and once in color on a 720 x 460 canvas; ScrollFill reveals the color layer as the page scrolls.
// Both layers are SVG so the whole group scales with its container.
</script>

<template>
  <ScrollFill
    label="A laptop, a tablet and a phone showing the Fluve app, drawn as wireframes that fill with color as you scroll"
    anchor="initial"
    class="aspect-[720/460] w-full max-w-[720px]"
  >
    <template #wire>
      <svg viewBox="0 0 720 460" class="block h-full w-full" fill="none">
        <rect x="110.75" y="20.75" width="498.5" height="310.5" rx="11.25" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5" />
        <!-- laptop screen, traced from its screenshot in the screenshot's own pixel coordinates -->
        <svg x="116" y="26" width="488" height="300" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" stroke="#94A3B8" stroke-width="3">
          <rect x="1.5" y="1.5" width="1437" height="897" rx="16" />
          <path d="M248 0V900" />
          <rect x="16" y="24" width="36" height="36" rx="8" />
          <rect x="16" y="84" width="216" height="46" rx="23" />
          <rect x="16" y="154" width="216" height="44" rx="10" />
          <circle cx="40" cy="176" r="8" /><circle cx="40" cy="224" r="8" /><circle cx="40" cy="272" r="8" /><circle cx="40" cy="320" r="8" />
          <circle cx="40" cy="792" r="8" />
          <rect x="16" y="818" width="216" height="58" rx="12" />
          <circle cx="45" cy="847" r="17" />
          <rect x="967" y="34" width="105" height="42" rx="21" />
          <rect x="1084" y="34" width="170" height="42" rx="21" />
          <rect x="434" y="97" width="820" height="44" rx="10" />
          <circle cx="449" cy="168" r="13" /><circle cx="475" cy="168" r="13" /><circle cx="501" cy="168" r="13" /><circle cx="527" cy="168" r="13" /><circle cx="553" cy="168" r="13" />
          <rect x="434" y="203" width="820" height="199" rx="22" />
          <rect x="444" y="255" width="800" height="65" rx="12" /><rect x="444" y="327" width="800" height="65" rx="12" />
          <circle cx="471" cy="287" r="11" /><circle cx="471" cy="359" r="11" /><circle cx="1213" cy="359" r="15" />
          <rect x="434" y="418" width="820" height="199" rx="22" />
          <rect x="444" y="470" width="800" height="65" rx="12" /><rect x="444" y="542" width="800" height="65" rx="12" />
          <circle cx="471" cy="502" r="11" /><circle cx="471" cy="574" r="11" />
          <rect x="434" y="633" width="820" height="199" rx="22" />
          <rect x="444" y="685" width="800" height="65" rx="12" /><rect x="444" y="757" width="800" height="65" rx="12" />
          <circle cx="1213" cy="717" r="15" /><circle cx="1213" cy="789" r="15" />
          <rect x="434" y="848" width="820" height="90" rx="22" />
          <g fill="#CBD5E1" stroke="none">
          <rect x="62" y="34" width="66" height="16" rx="8" />
          <rect x="84" y="101" width="86" height="12" rx="6" />
          <rect x="62" y="170" width="40" height="12" rx="6" /><rect x="62" y="218" width="46" height="12" rx="6" /><rect x="62" y="266" width="40" height="12" rx="6" /><rect x="62" y="314" width="58" height="12" rx="6" />
          <rect x="62" y="786" width="54" height="12" rx="6" />
          <rect x="75" y="835" width="56" height="11" rx="5" /><rect x="75" y="852" width="60" height="9" rx="4" />
          <rect x="436" y="40" width="136" height="32" rx="10" />
          <rect x="475" y="113" width="86" height="12" rx="6" />
          <rect x="576" y="162" width="56" height="12" rx="6" />
          <rect x="459" y="226" width="82" height="16" rx="8" />
          <rect x="495" y="273" width="216" height="11" rx="5" /><rect x="495" y="293" width="62" height="9" rx="4" />
          <rect x="495" y="345" width="166" height="11" rx="5" /><rect x="495" y="365" width="158" height="9" rx="4" />
          <rect x="459" y="441" width="58" height="16" rx="8" />
          <rect x="495" y="488" width="112" height="11" rx="5" /><rect x="495" y="508" width="178" height="9" rx="4" />
          <rect x="495" y="560" width="136" height="11" rx="5" /><rect x="495" y="580" width="36" height="9" rx="4" />
          <rect x="459" y="656" width="168" height="16" rx="8" />
          <rect x="459" y="702" width="121" height="11" rx="5" /><rect x="459" y="722" width="222" height="9" rx="4" />
          <rect x="459" y="774" width="188" height="11" rx="5" /><rect x="459" y="794" width="220" height="9" rx="4" />
          <rect x="459" y="871" width="93" height="16" rx="8" />
          </g>
        </svg>
        <path d="M70.75 332.75h578.5v3.25a10 10 0 0 1-10 10h-558.5a10 10 0 0 1-10-10z" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5" />
        <rect x="0.75" y="170.75" width="208.5" height="278.5" rx="15.25" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5" />
        <!-- tablet screen, traced from its screenshot in the screenshot's own pixel coordinates -->
        <svg x="6" y="176" width="198" height="268" viewBox="0 0 640 916" preserveAspectRatio="xMidYMin slice" stroke="#94A3B8" stroke-width="3.2">
          <rect x="1.6" y="1.6" width="636.8" height="912.8" rx="30" />
          <path d="M68 0V916" />
          <rect x="17" y="40" width="34" height="34" rx="8" />
          <circle cx="34" cy="109" r="20" />
          <rect x="8" y="145" width="52" height="45" rx="10" />
          <circle cx="34" cy="161" r="8" /><circle cx="34" cy="212" r="8" /><circle cx="34" cy="263" r="8" /><circle cx="34" cy="314" r="8" />
          <circle cx="34" cy="836" r="17" />
          <rect x="92" y="84" width="523" height="34" rx="8" />
          <rect x="92" y="140" width="523" height="62" rx="31" />
          <circle cx="119" cy="171" r="17" />
          <rect x="92" y="215" width="85" height="33" rx="16" />
          <circle cx="105" cy="273" r="11" /><circle cx="126" cy="273" r="11" /><circle cx="148" cy="273" r="11" /><circle cx="169" cy="273" r="11" /><circle cx="191" cy="273" r="11" />
          <rect x="92" y="299" width="523" height="156" rx="18" />
          <rect x="100" y="335" width="507" height="50" rx="10" /><rect x="100" y="391" width="507" height="56" rx="10" />
          <circle cx="121" cy="360" r="9" /><circle cx="121" cy="418" r="9" /><circle cx="584" cy="418" r="12" />
          <rect x="92" y="467" width="523" height="149" rx="18" />
          <rect x="100" y="503" width="507" height="50" rx="10" /><rect x="100" y="559" width="507" height="50" rx="10" />
          <circle cx="121" cy="528" r="9" /><circle cx="121" cy="583" r="9" />
          <rect x="92" y="629" width="523" height="177" rx="18" />
          <rect x="100" y="666" width="507" height="62" rx="10" /><rect x="100" y="735" width="507" height="62" rx="10" />
          <circle cx="123" cy="697" r="12" /><circle cx="123" cy="767" r="12" />
          <rect x="92" y="820" width="523" height="110" rx="18" />
          <g fill="#CBD5E1" stroke="none">
          <rect x="92" y="48" width="96" height="24" rx="8" />
          <rect x="127" y="96" width="64" height="10" rx="5" />
          <rect x="147" y="151" width="92" height="9" rx="4" /><rect x="147" y="166" width="120" height="9" rx="4" /><rect x="147" y="183" width="104" height="8" rx="4" />
          <rect x="210" y="268" width="42" height="10" rx="5" />
          <rect x="111" y="312" width="63" height="14" rx="7" />
          <rect x="140" y="348" width="166" height="9" rx="4" /><rect x="140" y="364" width="48" height="7" rx="3" />
          <rect x="140" y="407" width="128" height="9" rx="4" /><rect x="140" y="423" width="122" height="7" rx="3" />
          <rect x="111" y="480" width="44" height="14" rx="7" />
          <rect x="140" y="516" width="86" height="9" rx="4" /><rect x="140" y="532" width="130" height="7" rx="3" />
          <rect x="140" y="572" width="104" height="9" rx="4" /><rect x="140" y="588" width="28" height="7" rx="3" />
          <rect x="111" y="642" width="129" height="14" rx="7" />
          <rect x="145" y="679" width="93" height="9" rx="4" /><rect x="145" y="694" width="90" height="7" rx="3" /><rect x="145" y="708" width="74" height="7" rx="3" />
          <rect x="145" y="748" width="145" height="9" rx="4" /><rect x="145" y="763" width="86" height="7" rx="3" /><rect x="145" y="777" width="74" height="7" rx="3" />
          <rect x="111" y="833" width="72" height="14" rx="7" />
          </g>
        </svg>
        <rect x="560.75" y="150.75" width="148.5" height="304.5" rx="23.25" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5" />
        <!-- phone screen, traced from its screenshot in the screenshot's own pixel coordinates -->
        <svg x="566" y="156" width="138" height="294" viewBox="0 0 450 978" preserveAspectRatio="xMidYMin slice" stroke="#94A3B8" stroke-width="3.2">
          <rect x="1.6" y="1.6" width="446.8" height="954" rx="56" />
          <path d="M0 183V179a24 24 0 0 1 24-24H426a24 24 0 0 1 24 24v4" />
          <circle cx="42" cy="99" r="24" /><circle cx="349" cy="99" r="24" /><circle cx="407" cy="99" r="24" />
          <rect x="110" y="110" width="232" height="82" rx="41" fill="#F1F5F9" />
          <rect x="18" y="226" width="414" height="92" rx="46" />
          <circle cx="58" cy="271" r="27" />
          <rect x="18" y="335" width="124" height="48" rx="24" />
          <circle cx="37" cy="421" r="16" /><circle cx="68" cy="421" r="16" /><circle cx="99" cy="421" r="16" /><circle cx="131" cy="421" r="16" /><circle cx="162" cy="421" r="16" />
          <rect x="18" y="458" width="414" height="226" rx="24" />
          <rect x="30" y="511" width="390" height="72" rx="14" /><rect x="30" y="592" width="390" height="80" rx="14" />
          <circle cx="60" cy="547" r="13" /><circle cx="60" cy="632" r="13" /><circle cx="386" cy="632" r="18" />
          <rect x="18" y="702" width="414" height="300" rx="24" />
          <rect x="30" y="755" width="390" height="72" rx="14" />
          <circle cx="60" cy="791" r="13" />
          <rect x="-4" y="872" width="458" height="120" rx="24" fill="#F1F5F9" />
          <circle cx="225" cy="911" r="30" fill="#F1F5F9" />
          <circle cx="57" cy="900" r="9" /><circle cx="142" cy="900" r="9" /><circle cx="308" cy="900" r="9" /><circle cx="393" cy="900" r="9" />
          <g fill="#CBD5E1" stroke="none">
          <rect x="222" y="142" width="86" height="28" rx="9" /><rect x="142" y="136" width="34" height="38" rx="9" />
          <rect x="99" y="244" width="134" height="12" rx="6" /><rect x="99" y="266" width="173" height="12" rx="6" /><rect x="99" y="290" width="150" height="10" rx="5" />
          <rect x="62" y="353" width="60" height="12" rx="6" />
          <rect x="190" y="414" width="61" height="13" rx="6" />
          <rect x="47" y="479" width="90" height="18" rx="9" />
          <rect x="88" y="529" width="242" height="13" rx="6" /><rect x="88" y="552" width="71" height="11" rx="5" />
          <rect x="88" y="614" width="186" height="13" rx="6" /><rect x="88" y="637" width="178" height="11" rx="5" />
          <rect x="47" y="723" width="64" height="18" rx="9" />
          <rect x="88" y="773" width="125" height="13" rx="6" /><rect x="88" y="796" width="191" height="11" rx="5" />
          <rect x="44" y="921" width="26" height="9" rx="4" /><rect x="123" y="921" width="38" height="9" rx="4" /><rect x="292" y="921" width="32" height="9" rx="4" /><rect x="370" y="921" width="48" height="9" rx="4" />
          </g>
        </svg>
      </svg>
    </template>

    <template #color>
      <svg viewBox="0 0 720 460" class="block h-full w-full">
        <defs>
          <clipPath id="device-laptop-screen"><rect x="116" y="26" width="488" height="300" rx="6" /></clipPath>
          <clipPath id="device-tablet-screen"><rect x="6" y="176" width="198" height="268" rx="10" /></clipPath>
          <clipPath id="device-phone-screen"><rect x="566" y="156" width="138" height="294" rx="18" /></clipPath>
        </defs>
        <rect x="110" y="20" width="500" height="312" rx="12" fill="#0F172A" />
        <image href="/images/fluve-web.webp" x="116" y="26" width="488" height="300" preserveAspectRatio="xMidYMin slice" clip-path="url(#device-laptop-screen)" />
        <path d="M70 332h580v4a10 10 0 0 1-10 10h-560a10 10 0 0 1-10-10z" fill="#334155" />
        <rect x="0" y="170" width="210" height="280" rx="16" fill="#0F172A" />
        <image href="/images/fluve-tablet.webp" x="6" y="176" width="198" height="268" preserveAspectRatio="xMidYMin slice" clip-path="url(#device-tablet-screen)" />
        <rect x="560" y="150" width="150" height="306" rx="24" fill="#0F172A" />
        <image href="/images/fluve-phone.webp" x="566" y="156" width="138" height="294" preserveAspectRatio="xMidYMin slice" clip-path="url(#device-phone-screen)" />
      </svg>
    </template>
  </ScrollFill>
</template>
