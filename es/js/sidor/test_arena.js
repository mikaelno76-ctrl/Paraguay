  function go(biome) {
    document.getElementById('start').style.display = 'none';
    const EM = window.EliteMelee;
    EM.campaignBiome = biome;
    if (!document.getElementById('use3d').checked || !window.THREE) { EM.webglEnabled = false; EM.webglMode = 'classic2d'; }
    EM.initAudio();
    EM.startAmbush('bloom');
  }
