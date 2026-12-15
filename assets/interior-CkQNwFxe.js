const o=`# Hill Lane | first floor, cutaway. Dimensions in metres. Export with --scene.\r
units("m")\r
\r
# Shell/Parquet\r
Parquet_Shadow_01 = box(7.12,5,0.15) | bevel(all,0.016,3) | move(0,0.45,0.295) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Walnut_01 = box(7.02,4.9,0.036) | bevel(all,0.009,3) | move(0,0.45,0.207) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_01 = box(1.758561,0.198,0.03) | bevel(all,0.0018,3) | move(-2.67972,-1.95,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_01 = box(1.89905,0.198,0.03) | bevel(all,0.0018,3) | move(-0.848915,-1.95,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_01 = box(1.561268,0.198,0.03) | bevel(all,0.0018,3) | move(0.883244,-1.95,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_02 = box(1.893122,0.198,0.03) | bevel(all,0.0018,3) | move(2.612439,-1.95,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_02 = box(1.77331,0.198,0.03) | bevel(all,0.0018,3) | move(-2.672345,-1.75,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_03 = box(1.786572,0.198,0.03) | bevel(all,0.0018,3) | move(-0.890404,-1.75,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_03 = box(1.595219,0.198,0.03) | bevel(all,0.0018,3) | move(0.802492,-1.75,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_02 = box(1.956898,0.198,0.03) | bevel(all,0.0018,3) | move(2.580551,-1.75,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_04 = box(2.25835,0.198,0.03) | bevel(all,0.0018,3) | move(-2.429825,-1.55,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_05 = box(1.474554,0.198,0.03) | bevel(all,0.0018,3) | move(-0.561373,-1.55,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_06 = box(1.854509,0.198,0.03) | bevel(all,0.0018,3) | move(1.105159,-1.55,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_03 = box(1.524586,0.198,0.03) | bevel(all,0.0018,3) | move(2.796707,-1.55,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_04 = box(1.361671,0.198,0.03) | bevel(all,0.0018,3) | move(-2.878165,-1.35,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_07 = box(1.941656,0.198,0.03) | bevel(all,0.0018,3) | move(-1.224501,-1.35,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_01 = box(1.773797,0.198,0.03) | bevel(all,0.0018,3) | move(0.635225,-1.35,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_02 = box(1.453097,0.198,0.03) | bevel(all,0.0018,3) | move(2.250672,-1.35,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_03 = box(0.579779,0.198,0.03) | bevel(all,0.0018,3) | move(3.26911,-1.35,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_08 = box(0.911173,0.198,0.03) | bevel(all,0.0018,3) | move(-3.103413,-1.15,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_05 = box(1.411598,0.198,0.03) | bevel(all,0.0018,3) | move(-1.940027,-1.15,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_01 = box(1.474024,0.198,0.03) | bevel(all,0.0018,3) | move(-0.495216,-1.15,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_06 = box(2.40501,0.198,0.03) | bevel(all,0.0018,3) | move(1.446301,-1.15,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_07 = box(0.908194,0.198,0.03) | bevel(all,0.0018,3) | move(3.104903,-1.15,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_09 = box(0.948841,0.198,0.03) | bevel(all,0.0018,3) | move(-3.08458,-0.95,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_04 = box(1.794039,0.198,0.03) | bevel(all,0.0018,3) | move(-1.71114,-0.95,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_01 = box(1.501021,0.198,0.03) | bevel(all,0.0018,3) | move(-0.06161,-0.95,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_08 = box(1.704661,0.198,0.03) | bevel(all,0.0018,3) | move(1.543231,-0.95,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_02 = box(1.161439,0.198,0.03) | bevel(all,0.0018,3) | move(2.978281,-0.95,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_10 = box(1.667483,0.198,0.03) | bevel(all,0.0018,3) | move(-2.725259,-0.75,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_11 = box(1.44767,0.198,0.03) | bevel(all,0.0018,3) | move(-1.165682,-0.75,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_05 = box(1.486672,0.198,0.03) | bevel(all,0.0018,3) | move(0.303489,-0.75,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_06 = box(1.554374,0.198,0.03) | bevel(all,0.0018,3) | move(1.826012,-0.75,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_04 = box(0.953802,0.198,0.03) | bevel(all,0.0018,3) | move(3.082099,-0.75,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_07 = box(1.680767,0.198,0.03) | bevel(all,0.0018,3) | move(-2.718616,-0.55,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_12 = box(1.9719,0.198,0.03) | bevel(all,0.0018,3) | move(-0.890283,-0.55,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_08 = box(2.440208,0.198,0.03) | bevel(all,0.0018,3) | move(1.317771,-0.55,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_03 = box(1.019125,0.198,0.03) | bevel(all,0.0018,3) | move(3.049438,-0.55,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_02 = box(1.673583,0.198,0.03) | bevel(all,0.0018,3) | move(-2.722209,-0.35,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_05 = box(1.689017,0.198,0.03) | bevel(all,0.0018,3) | move(-1.038909,-0.35,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_04 = box(1.430104,0.198,0.03) | bevel(all,0.0018,3) | move(0.522652,-0.35,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_05 = box(2.319296,0.198,0.03) | bevel(all,0.0018,3) | move(2.399352,-0.35,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_13 = box(2.135036,0.198,0.03) | bevel(all,0.0018,3) | move(-2.491482,-0.15,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_06 = box(2.244534,0.198,0.03) | bevel(all,0.0018,3) | move(-0.299697,-0.15,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_03 = box(1.418194,0.198,0.03) | bevel(all,0.0018,3) | move(1.533667,-0.15,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_06 = box(1.314235,0.198,0.03) | bevel(all,0.0018,3) | move(2.901882,-0.15,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_09 = box(2.14662,0.198,0.03) | bevel(all,0.0018,3) | move(-2.48569,0.05,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_04 = box(2.082431,0.198,0.03) | bevel(all,0.0018,3) | move(-0.369165,0.05,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_07 = box(2.110559,0.198,0.03) | bevel(all,0.0018,3) | move(1.72933,0.05,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_14 = box(0.77239,0.198,0.03) | bevel(all,0.0018,3) | move(3.172805,0.05,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_08 = box(1.67006,0.198,0.03) | bevel(all,0.0018,3) | move(-2.72397,0.25,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_09 = box(1.419077,0.198,0.03) | bevel(all,0.0018,3) | move(-1.177401,0.25,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_10 = box(1.419133,0.198,0.03) | bevel(all,0.0018,3) | move(0.243704,0.25,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_07 = box(2.60373,0.198,0.03) | bevel(all,0.0018,3) | move(2.257135,0.25,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_08 = box(2.022411,0.198,0.03) | bevel(all,0.0018,3) | move(-2.547795,0.45,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_09 = box(2.37532,0.198,0.03) | bevel(all,0.0018,3) | move(-0.346929,0.45,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_15 = box(2.262573,0.198,0.03) | bevel(all,0.0018,3) | move(1.974017,0.45,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_10 = box(0.451696,0.198,0.03) | bevel(all,0.0018,3) | move(3.333152,0.45,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_16 = box(0.602326,0.198,0.03) | bevel(all,0.0018,3) | move(-3.257837,0.65,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_17 = box(1.405815,0.198,0.03) | bevel(all,0.0018,3) | move(-2.251766,0.65,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_11 = box(1.796568,0.198,0.03) | bevel(all,0.0018,3) | move(-0.648575,0.65,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_09 = box(1.810888,0.198,0.03) | bevel(all,0.0018,3) | move(1.157153,0.65,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_10 = box(1.494402,0.198,0.03) | bevel(all,0.0018,3) | move(2.811799,0.65,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_10 = box(1.613631,0.198,0.03) | bevel(all,0.0018,3) | move(-2.752185,0.85,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_11 = box(1.664138,0.198,0.03) | bevel(all,0.0018,3) | move(-1.1113,0.85,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_12 = box(1.83675,0.198,0.03) | bevel(all,0.0018,3) | move(0.641144,0.85,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_18 = box(1.643167,0.198,0.03) | bevel(all,0.0018,3) | move(2.383102,0.85,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_13 = box(0.352314,0.198,0.03) | bevel(all,0.0018,3) | move(3.382843,0.85,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_19 = box(1.164271,0.198,0.03) | bevel(all,0.0018,3) | move(-2.976864,1.05,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_05 = box(1.746843,0.198,0.03) | bevel(all,0.0018,3) | move(-1.519307,1.05,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_14 = box(1.455202,0.198,0.03) | bevel(all,0.0018,3) | move(0.083716,1.05,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_06 = box(2.196492,0.198,0.03) | bevel(all,0.0018,3) | move(1.911563,1.05,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_12 = box(0.547191,0.198,0.03) | bevel(all,0.0018,3) | move(3.285405,1.05,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_13 = box(1.433437,0.198,0.03) | bevel(all,0.0018,3) | move(-2.842281,1.25,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_14 = box(1.651342,0.198,0.03) | bevel(all,0.0018,3) | move(-1.297892,1.25,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_07 = box(2.21158,0.198,0.03) | bevel(all,0.0018,3) | move(0.63557,1.25,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_20 = box(1.81564,0.198,0.03) | bevel(all,0.0018,3) | move(2.65118,1.25,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_08 = box(1.264215,0.198,0.03) | bevel(all,0.0018,3) | move(-2.926893,1.45,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_09 = box(1.866738,0.198,0.03) | bevel(all,0.0018,3) | move(-1.359416,1.45,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_21 = box(2.493941,0.198,0.03) | bevel(all,0.0018,3) | move(0.822923,1.45,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_10 = box(1.487106,0.198,0.03) | bevel(all,0.0018,3) | move(2.815447,1.45,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_11 = box(1.687218,0.198,0.03) | bevel(all,0.0018,3) | move(-2.715391,1.65,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_15 = box(1.512586,0.198,0.03) | bevel(all,0.0018,3) | move(-1.113489,1.65,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_11 = box(2.276161,0.198,0.03) | bevel(all,0.0018,3) | move(0.782884,1.65,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_15 = box(1.636035,0.198,0.03) | bevel(all,0.0018,3) | move(2.740982,1.65,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_16 = box(2.181193,0.198,0.03) | bevel(all,0.0018,3) | move(-2.468404,1.85,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_16 = box(2.44324,0.198,0.03) | bevel(all,0.0018,3) | move(-0.154187,1.85,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_17 = box(1.855873,0.198,0.03) | bevel(all,0.0018,3) | move(1.99737,1.85,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_11 = box(0.631694,0.198,0.03) | bevel(all,0.0018,3) | move(3.243153,1.85,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_17 = box(2.027048,0.198,0.03) | bevel(all,0.0018,3) | move(-2.545476,2.05,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_12 = box(1.372139,0.198,0.03) | bevel(all,0.0018,3) | move(-0.843882,2.05,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_13 = box(1.699775,0.198,0.03) | bevel(all,0.0018,3) | move(0.694075,2.05,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_12 = box(2.013037,0.198,0.03) | bevel(all,0.0018,3) | move(2.552481,2.05,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_13 = box(0.509654,0.198,0.03) | bevel(all,0.0018,3) | move(-3.304173,2.25,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_14 = box(2.222994,0.198,0.03) | bevel(all,0.0018,3) | move(-1.935849,2.25,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_18 = box(1.517249,0.198,0.03) | bevel(all,0.0018,3) | move(-0.063728,2.25,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_19 = box(1.953516,0.198,0.03) | bevel(all,0.0018,3) | move(1.673655,2.25,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor1_18 = box(0.906587,0.198,0.03) | bevel(all,0.0018,3) | move(3.105707,2.25,0.385) | mat("Floor1", color=(0.772549,0.556863,0.376471), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_12 = box(1.914356,0.198,0.03) | bevel(all,0.0018,3) | move(-2.601822,2.45,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_13 = box(2.464542,0.198,0.03) | bevel(all,0.0018,3) | move(-0.410373,2.45,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_20 = box(2.007649,0.198,0.03) | bevel(all,0.0018,3) | move(1.827723,2.45,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_14 = box(0.725453,0.198,0.03) | bevel(all,0.0018,3) | move(3.196274,2.45,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor0_15 = box(0.770509,0.198,0.03) | bevel(all,0.0018,3) | move(-3.173746,2.65,0.385) | mat("Floor0", color=(0.8,0.584314,0.403922), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor5_22 = box(2.114516,0.198,0.03) | bevel(all,0.0018,3) | move(-1.729234,2.65,0.385) | mat("Floor5", color=(0.823529,0.615686,0.431373), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_15 = box(1.582605,0.198,0.03) | bevel(all,0.0018,3) | move(0.121327,2.65,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_21 = box(1.469941,0.198,0.03) | bevel(all,0.0018,3) | move(1.6496,2.65,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_22 = box(1.17243,0.198,0.03) | bevel(all,0.0018,3) | move(2.972785,2.65,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor4_16 = box(2.293642,0.198,0.03) | bevel(all,0.0018,3) | move(-2.412179,2.85,0.385) | mat("Floor4", color=(0.796078,0.576471,0.384314), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor3_23 = box(2.431818,0.198,0.03) | bevel(all,0.0018,3) | move(-0.047449,2.85,0.385) | mat("Floor3", color=(0.85098,0.658824,0.466667), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_14 = box(1.720915,0.198,0.03) | bevel(all,0.0018,3) | move(2.030918,2.85,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
Parquet_Floor2_15 = box(0.665625,0.198,0.03) | bevel(all,0.0018,3) | move(3.226188,2.85,0.385) | mat("Floor2", color=(0.815686,0.6,0.411765), roughness=0.78) | group("Shell/Parquet")\r
\r
# Shell/Joinery\r
Joinery_Plaster_01 = box(6.99,0.13,2.55) | move(-0.065,2.885,1.675) | mat("Plaster", color=(0.956863,0.901961,0.8), roughness=0.78) | group("Shell/Joinery")\r
Joinery_Walnut_01 = box(6.96,0.087,0.13) | bevel(all,0.005,3) | move(-0.04,2.776,0.465) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/Joinery")\r
Joinery_Oak_01 = box(6.926,0.23,0.12) | bevel(all,0.006,3) | move(-0.097,2.851,2.931) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Shell/Joinery")\r
Joinery_OakEdge_01 = box(0.09,0.22,2.47) | bevel(all,0.006,3) | move(-3.514,2.78,1.635) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Shell/Joinery")\r
Joinery_Walnut_02 = box(0.094,0.11,2.47) | bevel(all,0.005,3) | move(3.383,2.765,1.635) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/Joinery")\r
\r
# Shell/East\r
East_Wall_01 = box(0.13,5,0.57) | move(3.495,0.45,0.685) | mat("Wall", color=(0.921569,0.854902,0.74902), roughness=0.78) | group("Shell/East")\r
East_Wall_02 = box(0.13,5,0.58) | move(3.495,0.45,2.66) | mat("Wall", color=(0.921569,0.854902,0.74902), roughness=0.78) | group("Shell/East")\r
East_Walnut_01 = box(0.072,5,0.13) | move(3.394,0.45,0.465) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Oak_01 = box(0.206,5,0.12) | bevel(all,0.006,3) | move(3.469,0.45,2.931) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Shell/East")\r
East_Wall_03 = box(0.13,0.65,1.4) | move(3.495,-1.725,1.67) | mat("Wall", color=(0.921569,0.854902,0.74902), roughness=0.78) | group("Shell/East")\r
East_Wall_04 = box(0.13,0.73,1.4) | move(3.495,0.525,1.67) | mat("Wall", color=(0.921569,0.854902,0.74902), roughness=0.78) | group("Shell/East")\r
East_Wall_05 = box(0.13,0.5,1.4) | move(3.495,2.7,1.67) | mat("Wall", color=(0.921569,0.854902,0.74902), roughness=0.78) | group("Shell/East")\r
East_OakEdge_01 = box(0.186,0.074,2.47) | bevel(all,0.006,3) | move(3.48,-2.013,1.635) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Shell/East")\r
East_Teak_01 = box(0.206,0.082,1.4) | bevel(all,0.005,3) | move(3.497,-1.359,1.67) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_Teak_02 = box(0.206,1.4,0.08) | bevel(all,0.004,3) | move(3.497,-0.62,1.01) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_Teak_03 = box(0.206,0.082,1.4) | bevel(all,0.005,3) | move(3.497,0.119,1.67) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_Teak_04 = box(0.206,1.4,0.08) | bevel(all,0.004,3) | move(3.497,-0.62,2.33) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_OakEdge_02 = box(0.306,1.73,0.069) | bevel(all,0.009,3) | move(3.385,-0.62,0.97) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Shell/East")\r
East_Glass_01 = box(0.012,1.398,1.24) | move(3.52,-0.62,1.67) | mat("Glass", color=(0.576471,0.811765,0.866667), roughness=0.12, alpha=0.16) | group("Shell/East")\r
East_Walnut_02 = box(0.054,0.04,1.24) | move(3.472,-1.088,1.67) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_03 = box(0.054,0.04,1.24) | move(3.472,-0.62,1.67) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_04 = box(0.054,0.04,1.24) | move(3.472,-0.152,1.67) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_05 = box(0.058,1.395,0.042) | move(3.47,-0.62,1.967) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_06 = box(0.092,1.74,0.073) | bevel(all,0.007,3) | move(3.333,-0.62,2.556) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Honey_01 = box(0.114,1.67,0.026,at=[(3.318,-0.62,2.087),(3.318,-0.62,2.041),(3.318,-0.62,1.995),(3.318,-0.62,1.949),(3.318,-0.62,1.903)]) | move(0,0,0.4) | mat("Honey", color=(0.835294,0.635294,0.423529), roughness=0.78) | group("Shell/East")\r
East_Walnut_07 = cyl(0.008,0.344,axis=z,segs=32) | move(3.25,-1.25,2.371) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_08 = cyl(0.008,0.344,axis=z,segs=32) | move(3.25,0.01,2.371) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Teak_05 = box(0.206,0.082,1.4) | bevel(all,0.005,3) | move(3.497,0.931,1.67) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_Teak_06 = box(0.206,1.4,0.08) | bevel(all,0.004,3) | move(3.497,1.67,1.01) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_Teak_07 = box(0.206,0.082,1.4) | bevel(all,0.005,3) | move(3.497,2.409,1.67) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_Teak_08 = box(0.206,1.4,0.08) | bevel(all,0.004,3) | move(3.497,1.67,2.33) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Shell/East")\r
East_OakEdge_03 = box(0.306,1.73,0.069) | bevel(all,0.009,3) | move(3.385,1.67,0.97) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Shell/East")\r
East_Glass_02 = box(0.012,1.398,1.24) | move(3.52,1.67,1.67) | mat("Glass", color=(0.576471,0.811765,0.866667), roughness=0.12, alpha=0.16) | group("Shell/East")\r
East_Walnut_09 = box(0.054,0.04,1.24) | move(3.472,1.202,1.67) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_10 = box(0.054,0.04,1.24) | move(3.472,1.67,1.67) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_11 = box(0.054,0.04,1.24) | move(3.472,2.138,1.67) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_12 = box(0.058,1.395,0.042) | move(3.47,1.67,1.967) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_13 = box(0.092,1.74,0.073) | bevel(all,0.007,3) | move(3.333,1.67,2.556) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Honey_02 = box(0.114,1.67,0.026,at=[(3.318,1.67,2.087),(3.318,1.67,2.041),(3.318,1.67,1.995),(3.318,1.67,1.949),(3.318,1.67,1.903),(3.318,1.67,1.857),(3.318,1.67,1.811)]) | move(0,0,0.4) | mat("Honey", color=(0.835294,0.635294,0.423529), roughness=0.78) | group("Shell/East")\r
East_Walnut_14 = cyl(0.008,0.344,axis=z,segs=32) | move(3.25,1.04,2.371) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
East_Walnut_15 = cyl(0.008,0.344,axis=z,segs=32) | move(3.25,2.3,2.371) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Shell/East")\r
\r
# Lounge/Kilim\r
Kilim_Weave_01 = box(3.43,2.48,0.028) | bevel(vertical,0.14,3) | move(-0.716,0.82,0.414) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Rug_01 = box(3.364,2.42,0.01) | bevel(vertical,0.118,3) | move(-0.716,0.82,0.429) | mat("Rug", color=(0.909804,0.835294,0.690196), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_02 = box(0.021,2.289,0.001) | move(-2.304,0.82,0.4346) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Rust_01 = box(0.014,2.289,0.001) | move(-2.251,0.82,0.4346) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_03 = box(0.068,2.289,0.001) | move(-2.183,0.82,0.4346) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Rust_02 = box(0.012,2.289,0.001) | move(-2.115,0.82,0.4346) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Flax_01 = box(0.114,0.018,0.009,at=[(-2.466,-0.278,0.013),(-2.466,-0.24,0.013),(-2.466,-0.202,0.013),(-2.466,-0.164,0.013),(-2.466,-0.126,0.013),(-2.466,-0.088,0.013),(-2.466,-0.05,0.013),(-2.466,-0.012,0.013),(-2.466,0.026,0.013),(-2.466,0.064,0.013),(-2.466,0.102,0.013),(-2.466,0.14,0.013),(-2.466,0.178,0.013),(-2.466,0.216,0.013),(-2.466,0.254,0.013),(-2.466,0.292,0.013),(-2.466,0.33,0.013),(-2.466,0.368,0.013),(-2.466,0.406,0.013),(-2.466,0.444,0.013),(-2.466,0.482,0.013),(-2.466,0.52,0.013),(-2.466,0.558,0.013),(-2.466,0.596,0.013),(-2.466,0.634,0.013),(-2.466,0.672,0.013),(-2.466,0.71,0.013),(-2.466,0.748,0.013),(-2.466,0.786,0.013),(-2.466,0.824,0.013),(-2.466,0.862,0.013),(-2.466,0.9,0.013),(-2.466,0.938,0.013),(-2.466,0.976,0.013),(-2.466,1.014,0.013),(-2.466,1.052,0.013),(-2.466,1.09,0.013),(-2.466,1.128,0.013),(-2.466,1.166,0.013),(-2.466,1.204,0.013),(-2.466,1.242,0.013),(-2.466,1.28,0.013),(-2.466,1.318,0.013),(-2.466,1.356,0.013),(-2.466,1.394,0.013),(-2.466,1.432,0.013),(-2.466,1.47,0.013),(-2.466,1.508,0.013),(-2.466,1.546,0.013),(-2.466,1.584,0.013),(-2.466,1.622,0.013),(-2.466,1.66,0.013),(-2.466,1.698,0.013),(-2.466,1.736,0.013),(-2.466,1.774,0.013),(-2.466,1.812,0.013),(-2.466,1.85,0.013),(-2.466,1.888,0.013),(-2.466,1.926,0.013)]) | move(0,0,0.4) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_04 = box(2.701,0.014,0.001) | move(-0.716,-0.296,0.4349) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_05 = box(2.701,0.014,0.001) | move(-0.716,-0.251,0.4349) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_06 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.896,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_07 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.66,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_08 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.424,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_09 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.188,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_10 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.952,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_11 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.716,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_12 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.48,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_13 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.244,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_14 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.008,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_15 = box(0.068,0.068,0.002) | rot(0,0,45) | move(0.228,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_16 = box(0.068,0.068,0.002) | rot(0,0,45) | move(0.464,-0.174,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_17 = box(0.021,2.289,0.001) | move(0.872,0.82,0.4346) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Rust_03 = box(0.014,2.289,0.001) | move(0.819,0.82,0.4346) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_18 = box(0.068,2.289,0.001) | move(0.751,0.82,0.4346) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Rust_04 = box(0.012,2.289,0.001) | move(0.683,0.82,0.4346) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Flax_02 = box(0.114,0.018,0.009,at=[(1.034,-0.278,0.013),(1.034,-0.24,0.013),(1.034,-0.202,0.013),(1.034,-0.164,0.013),(1.034,-0.126,0.013),(1.034,-0.088,0.013),(1.034,-0.05,0.013),(1.034,-0.012,0.013),(1.034,0.026,0.013),(1.034,0.064,0.013),(1.034,0.102,0.013),(1.034,0.14,0.013),(1.034,0.178,0.013),(1.034,0.216,0.013),(1.034,0.254,0.013),(1.034,0.292,0.013),(1.034,0.33,0.013),(1.034,0.368,0.013),(1.034,0.406,0.013),(1.034,0.444,0.013),(1.034,0.482,0.013),(1.034,0.52,0.013),(1.034,0.558,0.013),(1.034,0.596,0.013),(1.034,0.634,0.013),(1.034,0.672,0.013),(1.034,0.71,0.013),(1.034,0.748,0.013),(1.034,0.786,0.013),(1.034,0.824,0.013),(1.034,0.862,0.013),(1.034,0.9,0.013),(1.034,0.938,0.013),(1.034,0.976,0.013),(1.034,1.014,0.013),(1.034,1.052,0.013),(1.034,1.09,0.013),(1.034,1.128,0.013),(1.034,1.166,0.013),(1.034,1.204,0.013),(1.034,1.242,0.013),(1.034,1.28,0.013),(1.034,1.318,0.013),(1.034,1.356,0.013),(1.034,1.394,0.013),(1.034,1.432,0.013),(1.034,1.47,0.013),(1.034,1.508,0.013),(1.034,1.546,0.013),(1.034,1.584,0.013),(1.034,1.622,0.013),(1.034,1.66,0.013),(1.034,1.698,0.013),(1.034,1.736,0.013),(1.034,1.774,0.013),(1.034,1.812,0.013),(1.034,1.85,0.013),(1.034,1.888,0.013),(1.034,1.926,0.013)]) | move(0,0,0.4) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_19 = box(2.701,0.014,0.001) | move(-0.716,1.936,0.4349) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_20 = box(2.701,0.014,0.001) | move(-0.716,1.891,0.4349) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_21 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.896,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_22 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.66,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_23 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.424,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_24 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-1.188,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_25 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.952,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_26 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.716,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_27 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.48,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_28 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.244,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_29 = box(0.068,0.068,0.002) | rot(0,0,45) | move(-0.008,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_30 = box(0.068,0.068,0.002) | rot(0,0,45) | move(0.228,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
Kilim_Weave_31 = box(0.068,0.068,0.002) | rot(0,0,45) | move(0.464,1.814,0.435) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Lounge/Kilim")\r
\r
# Lounge/Settee\r
Settee_Walnut_01 = cyl(0.054,0.157,axis=z,segs=12) | move(-1.65,1.83,0.489) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Settee")\r
Settee_Walnut_02 = cyl(0.054,0.157,axis=z,segs=12) | move(-1.65,2.538,0.489) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Settee")\r
Settee_Walnut_03 = cyl(0.054,0.157,axis=z,segs=12) | move(0.65,1.83,0.489) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Settee")\r
Settee_Walnut_04 = cyl(0.054,0.157,axis=z,segs=12) | move(0.65,2.538,0.489) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Settee")\r
Settee_Walnut_05 = box(2.6,0.965,0.095) | bevel(all,0.024,3) | move(-0.5,2.205,0.589) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Settee")\r
Settee_Moss_01 = box(2.64,0.993,0.164) | bevel(all,0.061,3) | move(-0.5,2.204,0.698) | mat("Moss", color=(0.25098,0.427451,0.396078), roughness=0.78) | group("Lounge/Settee")\r
Settee_Moss_02 = box(2.57,0.201,0.772) | bevel(all,0.086,3) | rot(-8,0,0) | move(-0.5,2.599,1.079) | mat("Moss", color=(0.25098,0.427451,0.396078), roughness=0.78) | group("Lounge/Settee")\r
Settee_Fabric_01 = box(0.206,1.01,0.542) | bevel(all,0.091,3) | move(-1.738,2.164,0.893) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Lounge/Settee")\r
Settee_Fabric_02 = box(1.11,0.823,0.219) | bevel(all,0.087,3) | move(-1.058,2.082,0.839) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Lounge/Settee")\r
Settee_Fabric_03 = box(1.106,0.257,0.639) | bevel(all,0.113,3) | rot(-12,0,0) | move(-1.057,2.433,1.225) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Lounge/Settee")\r
Settee_Fabric_04 = box(0.206,1.01,0.542) | bevel(all,0.091,3) | move(0.738,2.164,0.893) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Lounge/Settee")\r
Settee_Fabric_05 = box(1.11,0.823,0.219) | bevel(all,0.087,3) | move(0.058,2.082,0.839) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Lounge/Settee")\r
Settee_Fabric_06 = box(1.106,0.257,0.639) | bevel(all,0.113,3) | rot(-12,0,0) | move(0.057,2.433,1.225) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Lounge/Settee")\r
Throw_01 = box(0.501,0.269,0.501) | bevel(all,0.117,3) | rot(-16,13,19) | move(-1.316,2.116,1.208) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Lounge/Settee")\r
Settee_Oat_01 = sphere(1,segs=16,rings=10) | scale(0.027,0.014,0.027) | rot(-15,13,19) | move(-1.304,1.978,1.237) | mat("Oat", color=(0.839216,0.713725,0.572549), roughness=0.78) | group("Lounge/Settee")\r
Throw_02 = box(0.395,0.269,0.395) | bevel(all,0.117,3) | rot(-16,-12,8) | move(-0.958,2.006,1.152) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Lounge/Settee")\r
Settee_Clay_01 = sphere(1,segs=16,rings=10) | scale(0.027,0.014,0.027) | rot(-15,-12,8) | move(-0.946,1.868,1.181) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Lounge/Settee")\r
Throw_03 = box(0.485,0.269,0.485) | bevel(all,0.117,3) | rot(-16,-18,-22) | move(0.38,2.104,1.213) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Lounge/Settee")\r
Settee_Clay_02 = sphere(1,segs=16,rings=10) | scale(0.027,0.014,0.027) | rot(-15,-18,-22) | move(0.392,1.966,1.242) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Lounge/Settee")\r
\r
# Lounge/Mochi\r
Mochi_Fur_01 = sphere(1,segs=24,rings=10) | scale(0.329,0.216,0.155) | rot(0,0,-9) | move(-0.22,2.04,1.069) | mat("Fur", color=(0.980392,0.854902,0.635294), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Marmalade_01 = sphere(1,segs=16,rings=10) | scale(0.222,0.175,0.093) | rot(0,0,-12) | move(-0.291,2.082,1.149) | mat("Marmalade", color=(0.803922,0.466667,0.231373), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Fur_02 = sphere(1,segs=24,rings=10) | scale(0.147,0.135,0.132) | move(-0.054,1.964,1.147) | mat("Fur", color=(0.980392,0.854902,0.635294), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Marmalade_02 = cone(0.067,0.006,0.139,segs=7) | rot(0,-17,0) | move(-0.149,1.975,1.261) | mat("Marmalade", color=(0.803922,0.466667,0.231373), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Wenge_01 = cyl(0.005,0.046626,axis=z,segs=10) | rot(0,82.6065,158.428693) | move(-0.1075,1.8415,1.167) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Marmalade_03 = cone(0.067,0.006,0.139,segs=7) | rot(0,17,0) | move(0.039,1.975,1.261) | mat("Marmalade", color=(0.803922,0.466667,0.231373), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Wenge_02 = cyl(0.005,0.046626,axis=z,segs=10) | rot(0,82.6065,21.571307) | move(0.0015,1.8415,1.167) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Teak_01 = sphere(1,segs=16,rings=10) | scale(0.012,0.009,0.009) | move(-0.055,1.825,1.141) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_Marmalade_04 = sphere(1,segs=16,rings=10) | scale(0.239,0.068,0.069) | rot(0,-3,-10) | move(-0.319,1.849,1.014) | mat("Marmalade", color=(0.803922,0.466667,0.231373), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_White_01 = sphere(1,segs=16,rings=10) | scale(0.089,0.059,0.057) | move(-0.127,1.817,1.023) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_White_02 = sphere(1,segs=16,rings=10) | scale(0.053,0.086,0.047) | move(-0.124,1.889,1.012) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Lounge/Mochi")\r
Mochi_White_03 = sphere(1,segs=16,rings=10) | scale(0.053,0.086,0.047) | move(0.022,1.889,1.012) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Lounge/Mochi")\r
\r
# Lounge/Chabudai\r
Chabudai_Walnut_01 = cyl(0.039,0.324477,axis=z,segs=12) | rot(0,170.471689,-151.049005) | move(-0.9945,0.635,0.6) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Walnut_02 = cyl(0.039,0.324477,axis=z,segs=12) | rot(0,170.471689,151.049005) | move(-0.9945,1.087,0.6) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Walnut_03 = cyl(0.039,0.324477,axis=z,segs=12) | rot(0,170.471689,-28.950995) | move(-0.1215,0.635,0.6) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Walnut_04 = cyl(0.039,0.324477,axis=z,segs=12) | rot(0,170.471689,28.950995) | move(-0.1215,1.087,0.6) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Walnut_05 = box(0.94,0.533,0.087) | bevel(all,0.036,3) | move(-0.558,0.861,0.745) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Honey_01 = box(1.38,0.802,0.096) | bevel(vertical,0.331,3) | move(-0.558,0.861,0.818) | mat("Honey", color=(0.835294,0.635294,0.423529), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Fir_01 = box(0.333,0.228,0.048) | bevel(all,0.004,3) | rot(0,0,11) | move(-0.914,0.829,0.89) | mat("Fir", color=(0.137255,0.341176,0.321569), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Page_01 = box(0.334,0.226,0.034) | bevel(all,0.002,3) | rot(0,0,11) | move(-0.914,0.829,0.89) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Cream_01 = box(0.31,0.209,0.037) | bevel(all,0.004,3) | rot(0,0,-8) | move(-0.919,0.836,0.9325) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Page_02 = box(0.311,0.207,0.023) | bevel(all,0.002,3) | rot(0,0,-8) | move(-0.919,0.836,0.9325) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Clay_01 = box(0.131,0.112,0.003) | rot(0,0,-8) | move(-0.91,0.835,0.952) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Walnut_06 = cyl(0.237,0.026,axis=z,segs=32) | move(-0.325,0.928,0.879) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Teak_01 = cyl(0.217,0.009,axis=z,segs=32) | move(-0.325,0.928,0.895) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Pine_01 = revolve([(0,0),(0.065,0),(0.098,0.034),(0.103,0.091),(0.084,0.135),(0.063,0.141),(0.061,0.15),(0,0.15)],segs=32) | move(-0.31,0.96,0.9) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Gold_01 = cyl(0.055,0.014,axis=z,segs=32) | move(-0.31,0.96,1.055) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Lounge/Chabudai")\r
Chabudai_Pine_02 = sphere(1,segs=16,rings=10) | scale(0.026,0.026,0.021) | move(-0.31,0.96,1.08) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Pine_03 = torus(0.088,0.008,segs=32,rings=8) | rot(90,0,0) | move(-0.31,0.96,1.093) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Pine_04 = cyl(0.024,0.129468,axis=z,segs=10) | rot(0,51.271077,180) | move(-0.4265,0.96,1.0035) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Ivory_01 = cyl(0.047,0.09,axis=z,segs=32) | move(-0.225,0.803,0.945) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Shadow_01 = cyl(0.041,0.0012,axis=z,segs=32) | move(-0.225,0.803,0.9905) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Ivory_02 = torus(0.024,0.0065,segs=32,rings=8) | rot(90,0,0) | move(-0.178,0.803,0.951) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Pearl_01 = cyl(0.0423,0.081,axis=z,segs=32) | move(-0.105,0.661,0.9065) | mat("Pearl", color=(0.984314,0.94902,0.847059), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Shadow_02 = cyl(0.0369,0.00108,axis=z,segs=32) | move(-0.105,0.661,0.94745) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Lounge/Chabudai")\r
Chabudai_Pearl_02 = torus(0.0216,0.00585,segs=32,rings=8) | rot(90,0,0) | move(-0.0627,0.661,0.9119) | mat("Pearl", color=(0.984314,0.94902,0.847059), roughness=0.78) | group("Lounge/Chabudai")\r
\r
# Lounge/ReadingChair\r
ReadingChair_Teak_01 = box(0.8,0.766,0.097) | bevel(all,0.026,3) | rot(0,0,80) | move(-2.554,0.4,0.696) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Rust_01 = box(0.745,0.723,0.194) | bevel(all,0.084,3) | rot(0,0,80) | move(-2.509684,0.392186,0.827) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Rust_02 = box(0.725,0.202,0.63) | bevel(all,0.089,3) | rot(-14,0,80) | move(-2.824822,0.447753,1.076) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Ivory_01 = box(0.425,0.183,0.387) | bevel(all,0.081,3) | rot(-16,0,80) | move(-2.660464,0.337538,1.091) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_OakEdge_01 = box(0.077,0.814,0.068) | bevel(all,0.025,3) | rot(0,0,80) | move(-2.618706,-0.013039,1.061) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Teak_02 = cyl(0.039,0.632083,axis=z,segs=10) | rot(0,7.271179,170) | move(-2.349854,-0.060445,0.7265) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Teak_03 = cyl(0.039,0.632083,axis=z,segs=10) | rot(0,7.271179,-10) | move(-2.903316,0.037145,0.7265) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_OakEdge_02 = box(0.077,0.814,0.068) | bevel(all,0.025,3) | rot(0,0,80) | move(-2.473537,0.81026,1.061) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Teak_04 = cyl(0.039,0.632083,axis=z,segs=10) | rot(0,7.271179,170) | move(-2.204684,0.762855,0.7265) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Teak_05 = cyl(0.039,0.632083,axis=z,segs=10) | rot(0,7.271179,-10) | move(-2.758146,0.860445,0.7265) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Teak_06 = box(0.042,0.042,0.547) | bevel(all,0.009,3) | rot(-14,0,80) | move(-2.979927,0.247647,1.099) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Teak_07 = box(0.042,0.042,0.547) | bevel(all,0.009,3) | rot(-14,0,80) | move(-2.941029,0.468244,1.099) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
ReadingChair_Teak_08 = box(0.042,0.042,0.547) | bevel(all,0.009,3) | rot(-14,0,80) | move(-2.902132,0.688841,1.099) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Lounge/ReadingChair")\r
\r
# Library/Bookcase\r
Bookcase_Walnut_01 = box(1.428,0.372,2.444) | bevel(all,0.012,3) | move(-2.683,2.609,1.622) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Shadow_01 = box(1.34,0.064,1.814) | move(-2.683,2.392,1.882) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Oak_01 = box(0.048,0.374,1.892) | bevel(all,0.004,3) | move(-3.366,2.369,1.86) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Oak_02 = box(0.048,0.374,1.892) | bevel(all,0.004,3) | move(-2,2.369,1.86) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Oak_03 = box(0.048,0.374,1.892) | bevel(all,0.004,3) | move(-2.65,2.369,1.86) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_OakEdge_01 = box(1.432,0.399,0.043) | bevel(all,0.005,3) | move(-2.683,2.366,0.94) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_OakEdge_02 = box(1.432,0.399,0.043) | bevel(all,0.005,3) | move(-2.683,2.366,1.39) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_OakEdge_03 = box(1.432,0.399,0.043) | bevel(all,0.005,3) | move(-2.683,2.366,1.84) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_OakEdge_04 = box(1.432,0.399,0.043) | bevel(all,0.005,3) | move(-2.683,2.366,2.29) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_OakEdge_05 = box(1.432,0.399,0.043) | bevel(all,0.005,3) | move(-2.683,2.366,2.801) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Walnut_02 = box(1.41,0.38,0.49) | move(-2.683,2.367,0.676) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Oak_04 = box(0.673,0.067,0.425) | bevel(all,0.012,3) | move(-3.028,2.153,0.691) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_01 = cyl(0.023,0.052,axis=y,segs=32) | move(-2.83135,2.1,0.72) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Oak_05 = box(0.673,0.067,0.425) | bevel(all,0.012,3) | move(-2.338,2.153,0.691) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_02 = cyl(0.023,0.052,axis=y,segs=32) | move(-2.53465,2.1,0.72) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Teak_01 = box(0.034385,0.176077,0.217285) | bevel(all,0.002,3) | move(-3.278807,2.288,1.070642) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_01 = box(0.027508,0.003,0.011) | move(-3.278807,2.198961,1.016) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Persimmon_01 = box(0.049602,0.171605,0.335987) | bevel(all,0.002,3) | move(-3.232814,2.288,1.129994) | mat("Persimmon", color=(0.85098,0.301961,0.164706), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_03 = box(0.039681,0.003,0.011) | move(-3.232814,2.201198,1.016) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_02 = box(0.037697,0.003,0.035) | move(-3.232814,2.201198,1.249987) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Persimmon_02 = box(0.058355,0.20823,0.281951) | bevel(all,0.002,3) | move(-3.174835,2.288,1.102976) | mat("Persimmon", color=(0.85098,0.301961,0.164706), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_03 = box(0.046684,0.003,0.011) | move(-3.174835,2.182885,1.016) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_04 = box(0.04435,0.003,0.035) | move(-3.174835,2.182885,1.195951) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_White_01 = box(0.051219,0.203964,0.219905) | bevel(all,0.002,3) | move(-3.116048,2.288,1.071953) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_04 = box(0.040976,0.003,0.011) | move(-3.116048,2.185018,1.016) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Rust_01 = box(0.055382,0.17781,0.34092) | bevel(all,0.002,3) | move(-3.058747,2.288,1.13246) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_05 = box(0.044305,0.003,0.011) | move(-3.058747,2.198095,1.016) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_06 = box(0.04209,0.003,0.035) | move(-3.058747,2.198095,1.25492) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ink_01 = box(0.056122,0.186712,0.343788) | bevel(all,0.002,3) | move(-2.998996,2.288,1.133894) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_07 = box(0.044897,0.003,0.011) | move(-2.998996,2.193644,1.016) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_08 = box(0.042652,0.003,0.035) | move(-2.998996,2.193644,1.257788) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ink_02 = box(0.062704,0.161879,0.254184) | bevel(all,0.002,3) | move(-2.935583,2.288,1.089092) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_09 = box(0.050164,0.003,0.011) | move(-2.935583,2.206061,1.016) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Pine_01 = box(0.046491,0.177396,0.364631) | bevel(all,0.002,3) | move(-2.876985,2.288,1.144316) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_05 = box(0.037193,0.003,0.011) | move(-2.876985,2.198302,1.016) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_10 = box(0.035333,0.003,0.035) | move(-2.876985,2.198302,1.278631) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Pine_02 = box(0.05934,0.161984,0.366954) | bevel(all,0.002,3) | move(-2.82007,2.288,1.145477) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_06 = box(0.047472,0.003,0.011) | move(-2.82007,2.206008,1.016) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_11 = box(0.045098,0.003,0.035) | move(-2.82007,2.206008,1.280954) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Sun_01 = box(0.067021,0.163516,0.322834) | bevel(all,0.002,3) | move(-2.54949,2.288,1.573417) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_12 = box(0.053617,0.003,0.011) | move(-2.54949,2.205242,1.466) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Sage_01 = box(0.058673,0.164052,0.288684) | bevel(all,0.002,3) | move(-2.482643,2.288,1.556342) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_07 = box(0.046939,0.003,0.011) | move(-2.482643,2.204974,1.466) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_13 = box(0.044592,0.003,0.035) | move(-2.482643,2.204974,1.652684) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Mist_01 = box(0.050185,0.167491,0.35988) | bevel(all,0.002,3) | move(-2.424213,2.288,1.59194) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_08 = box(0.040148,0.003,0.011) | move(-2.424213,2.203254,1.466) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_14 = box(0.038141,0.003,0.035) | move(-2.424213,2.203254,1.72388) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Blue_01 = box(0.047228,0.208137,0.286275) | bevel(all,0.002,3) | move(-2.371507,2.288,1.555137) | mat("Blue", color=(0.278431,0.411765,0.490196), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_09 = box(0.037782,0.003,0.011) | move(-2.371507,2.182931,1.466) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Persimmon_03 = box(0.063074,0.208228,0.275346) | bevel(all,0.002,3) | move(-2.312355,2.288,1.549673) | mat("Persimmon", color=(0.85098,0.301961,0.164706), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_10 = box(0.05046,0.003,0.011) | move(-2.312355,2.182886,1.466) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_15 = box(0.047937,0.003,0.035) | move(-2.312355,2.182886,1.639346) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Teak_02 = box(0.058924,0.193723,0.34064) | bevel(all,0.002,3) | move(-2.247356,2.288,1.58232) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_16 = box(0.047139,0.003,0.011) | move(-2.247356,2.190138,1.466) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_17 = box(0.044782,0.003,0.035) | move(-2.247356,2.190138,1.70464) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Rust_02 = box(0.055621,0.202238,0.366623) | bevel(all,0.002,3) | move(-2.186084,2.288,1.595312) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_11 = box(0.044497,0.003,0.011) | move(-2.186084,2.185881,1.466) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Sun_02 = box(0.047614,0.197933,0.245651) | bevel(all,0.002,3) | move(-3.267193,2.288,1.984826) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_18 = box(0.038091,0.003,0.011) | move(-3.267193,2.188034,1.916) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Sun_03 = box(0.059408,0.194755,0.284053) | bevel(all,0.002,3) | move(-3.209682,2.288,2.004026) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_19 = box(0.047527,0.003,0.011) | move(-3.209682,2.189622,1.916) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_20 = box(0.04515,0.003,0.035) | move(-3.209682,2.189622,2.098053) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Sage_02 = box(0.055548,0.198226,0.326731) | bevel(all,0.002,3) | move(-3.148204,2.288,2.025366) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_12 = box(0.044438,0.003,0.011) | move(-3.148204,2.187887,1.916) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_21 = box(0.042216,0.003,0.035) | move(-3.148204,2.187887,2.140731) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Cream_01 = box(0.057077,0.202511,0.318714) | bevel(all,0.002,3) | move(-3.087892,2.288,2.021357) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_13 = box(0.045661,0.003,0.011) | move(-3.087892,2.185744,1.916) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Mist_02 = box(0.053316,0.179923,0.356967) | bevel(all,0.002,3) | move(-3.028696,2.288,2.040483) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_14 = box(0.042653,0.003,0.011) | move(-3.028696,2.197038,1.916) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_22 = box(0.04052,0.003,0.035) | move(-3.028696,2.197038,2.170967) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Mist_03 = box(0.056151,0.170828,0.279267) | bevel(all,0.002,3) | move(-2.969962,2.288,2.001634) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_23 = box(0.044921,0.003,0.011) | move(-2.969962,2.201586,1.916) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_24 = box(0.042675,0.003,0.035) | move(-2.969962,2.201586,2.093267) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_White_02 = box(0.051294,0.174713,0.22155) | bevel(all,0.002,3) | move(-2.91224,2.288,1.972775) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_25 = box(0.041035,0.003,0.011) | move(-2.91224,2.199643,1.916) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Mist_04 = box(0.041387,0.187045,0.314444) | bevel(all,0.002,3) | move(-2.861899,2.288,2.019222) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_26 = box(0.03311,0.003,0.011) | move(-2.861899,2.193478,1.916) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_27 = box(0.031454,0.003,0.035) | move(-2.861899,2.193478,2.128444) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Cream_02 = box(0.067316,0.183874,0.281264) | bevel(all,0.002,3) | move(-2.803547,2.288,2.002632) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_15 = box(0.053853,0.003,0.011) | move(-2.803547,2.195063,1.916) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_28 = box(0.05116,0.003,0.035) | move(-2.803547,2.195063,2.095264) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Pine_03 = box(0.064236,0.185923,0.337296) | bevel(all,0.002,3) | move(-2.553882,2.288,2.480648) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_16 = box(0.051389,0.003,0.011) | move(-2.553882,2.194039,2.366) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Pine_04 = box(0.034234,0.207312,0.243167) | bevel(all,0.002,3) | move(-2.500647,2.288,2.433583) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_29 = box(0.027387,0.003,0.011) | move(-2.500647,2.183344,2.366) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_30 = box(0.026018,0.003,0.035) | move(-2.500647,2.183344,2.507167) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_White_03 = box(0.067506,0.204719,0.35719) | bevel(all,0.002,3) | move(-2.445777,2.288,2.490595) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_31 = box(0.054005,0.003,0.011) | move(-2.445777,2.18464,2.366) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_32 = box(0.051305,0.003,0.035) | move(-2.445777,2.18464,2.62119) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_White_04 = box(0.045345,0.197741,0.330136) | bevel(all,0.002,3) | move(-2.385352,2.288,2.477068) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_33 = box(0.036276,0.003,0.011) | move(-2.385352,2.188129,2.366) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Cream_03 = box(0.042622,0.185255,0.281002) | bevel(all,0.002,3) | move(-2.337369,2.288,2.452501) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_34 = box(0.034098,0.003,0.011) | move(-2.337369,2.194372,2.366) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_35 = box(0.032393,0.003,0.035) | move(-2.337369,2.194372,2.545002) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Rust_03 = box(0.065681,0.206047,0.224494) | bevel(all,0.002,3) | move(-2.279217,2.288,2.424247) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Gold_17 = box(0.052545,0.003,0.011) | move(-2.279217,2.183976,2.366) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/Bookcase")\r
Bookcase_Page_36 = box(0.049918,0.003,0.035) | move(-2.279217,2.183976,2.488494) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Rust_04 = box(0.338,0.208,0.05) | bevel(all,0.004,3) | rot(0,0,2.912689) | move(-3.123,2.271,1.437) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_37 = box(0.339,0.206,0.036) | bevel(all,0.002,3) | rot(0,0,2.912689) | move(-3.123,2.271,1.437) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Cream_04 = box(0.338,0.208,0.05) | bevel(all,0.004,3) | rot(0,0,-1.592977) | move(-3.123,2.271,1.488) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_38 = box(0.339,0.206,0.036) | bevel(all,0.002,3) | rot(0,0,-1.592977) | move(-3.123,2.271,1.488) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_White_05 = box(0.338,0.208,0.05) | bevel(all,0.004,3) | rot(0,0,2.422575) | move(-3.123,2.271,1.539) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_39 = box(0.339,0.206,0.036) | bevel(all,0.002,3) | rot(0,0,2.422575) | move(-3.123,2.271,1.539) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Cream_05 = box(0.338,0.208,0.05) | bevel(all,0.004,3) | rot(0,0,3.81347) | move(-2.476,2.271,0.987) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_40 = box(0.339,0.206,0.036) | bevel(all,0.002,3) | rot(0,0,3.81347) | move(-2.476,2.271,0.987) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Teak_03 = box(0.338,0.208,0.05) | bevel(all,0.004,3) | rot(0,0,0.563252) | move(-2.476,2.271,1.038) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_41 = box(0.339,0.206,0.036) | bevel(all,0.002,3) | rot(0,0,0.563252) | move(-2.476,2.271,1.038) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Sun_04 = box(0.338,0.208,0.05) | bevel(all,0.004,3) | rot(0,0,3.907282) | move(-2.476,2.271,1.089) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Page_42 = box(0.339,0.206,0.036) | bevel(all,0.002,3) | rot(0,0,3.907282) | move(-2.476,2.271,1.089) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Mist_05 = revolve([(0,0),(0.05607,0),(0.0801,0.06942),(0.08544,0.1335),(0.07209,0.18156),(0.03471,0.21627),(0.03471,0.267),(0.028569,0.267),(0.028569,0.212265),(0,0.21093)],segs=32) | move(-2.846,2.235,1.412) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Clay_01 = revolve([(0,0),(0.04368,0),(0.05694,0.111794),(0.06084,0.113022),(0.06084,0.12285),(0.05031,0.12285),(0.05031,0.10647),(0,0.10647)],segs=24) | move(-2.338,2.28,1.862) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Soil_01 = cyl(0.05031,0.009,axis=z,segs=32) | move(-2.338,2.28,1.97393) | mat("Soil", color=(0.282353,0.219608,0.188235), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_01 = cyl(0.00234,0.16158,axis=z,segs=6) | rot(0,21.152878,0) | move(-2.308846,2.28,2.046546) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Leaf_01 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(-33.926172,-46.387526,0) | move(-2.270364,2.28,2.124623) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_02 = cyl(0.00234,0.230408,axis=z,segs=6) | rot(0,13.256195,137.507579) | move(-2.357479,2.297844,2.083334) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Jade_01 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(-17.019952,-6.685135,137.507579) | move(-2.383191,2.321399,2.198199) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_03 = cyl(0.00234,0.125731,axis=z,segs=6) | rot(0,27.855677,-84.984842) | move(-2.335432,2.250739,2.026781) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Leaf_02 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(-40.383085,-18.781407,275.015158) | move(-2.332043,2.212114,2.085093) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_04 = cyl(0.00234,0.242295,axis=z,segs=6) | rot(0,13.991199,52.522737) | move(-2.320178,2.303245,2.088753) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Jade_02 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(12.836587,-42.995581,412.522737) | move(-2.296654,2.333927,2.209037) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_05 = cyl(0.00234,0.14341,axis=z,segs=6) | rot(0,44.825468,-169.969684) | move(-2.387776,2.271196,2.022057) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Jade_03 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(-5.507979,-40.503623,550.030316) | move(-2.45348,2.259575,2.075645) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_06 = cyl(0.00234,0.215765,axis=z,segs=6) | rot(0,20.591031,-32.462105) | move(-2.305987,2.259635,2.072191) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Leaf_03 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(-8.570569,-41.893229,687.537895) | move(-2.263729,2.232753,2.175911) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_07 = cyl(0.00234,0.195685,axis=z,segs=6) | rot(0,19.005779,105.045474) | move(-2.346271,2.310771,2.063708) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Jade_04 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(39.183583,-49.673155,825.045474) | move(-2.35719,2.35139,2.158947) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_08 = cyl(0.00234,0.217513,axis=z,segs=6) | rot(0,21.634256,-117.446947) | move(-2.356481,2.244417,2.072295) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Jade_05 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(-40.655242,2.960708,962.553053) | move(-2.380877,2.197447,2.17612) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Ivy_09 = cyl(0.00234,0.209836,axis=z,segs=6) | rot(0,12.665994,20.060632) | move(-2.316391,2.287891,2.073565) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Jade_06 = sphere(1,segs=10,rings=10) | scale(0.04875,0.02223,0.00546) | rot(-20.527893,-40.787264,1100.060632) | move(-2.287866,2.298307,2.17866) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Pearl_01 = revolve([(0,0),(0.07287,0),(0.1041,0.09022),(0.11104,0.1735),(0.09369,0.23596),(0.04511,0.28107),(0.04511,0.347),(0.037129,0.347),(0.037129,0.275865),(0,0.27413)],segs=32) | move(-3.091,2.266,2.312) | mat("Pearl", color=(0.984314,0.94902,0.847059), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Fir_01 = revolve([(0,0),(0.04242,0),(0.0606,0.05252),(0.06464,0.101),(0.05454,0.13736),(0.02626,0.16362),(0.02626,0.202),(0.021614,0.202),(0.021614,0.16059),(0,0.15958)],segs=32) | move(-2.853,2.265,2.312) | mat("Fir", color=(0.137255,0.341176,0.321569), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Glow_01 = box(0.292,0.171,0.154) | bevel(all,0.047,3) | move(-2.384,2.301,1.215) | mat("Glow", color=(1,0.894118,0.643137), emissive=(1,0.56,0.16)) | group("Library/Bookcase")\r
Bookcase_Walnut_03 = box(0.31,0.176,0.041) | bevel(all,0.008,3) | move(-2.384,2.302,1.123) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Teak_04 = box(0.058,0.233,0.012) | move(-3.346,2.27,2.814) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/Bookcase")\r
Bookcase_Teak_05 = box(0.058,0.233,0.012) | move(-2.285,2.27,2.814) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/Bookcase")\r
\r
# Lounge/Woodwork\r
Woodwork_Oak_01 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.275,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_02 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.341,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_03 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.407,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_04 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.473,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_05 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.539,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_06 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.605,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_07 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.671,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_08 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.737,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_09 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.803,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_10 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.869,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_11 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(1.935,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
Woodwork_Oak_12 = box(0.042,0.09,2.463) | bevel(all,0.005,3) | move(2.001,2.772,1.669) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Lounge/Woodwork")\r
\r
# Lounge/Print\r
Print_Walnut_01 = box(1.833348,0.056202,1.043613) | move(-0.422,2.774,2.194) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Print")\r
Print_Ash_01 = box(1.78296,0.004845,0.996132) | move(-0.422,2.74493,2.194) | mat("Ash", color=(0.890196,0.705882,0.509804), roughness=0.78) | group("Lounge/Print")\r
Print_Cream_01 = box(1.749045,0.004845,0.974814) | move(-0.422,2.741054,2.194) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Lounge/Print")\r
Print_Peach_01 = box(1.580439,0.005814,0.814929) | move(-0.422,2.736209,2.194) | mat("Peach", color=(1,0.8,0.631373), roughness=0.78) | group("Lounge/Print")\r
Print_Persimmon_01 = cyl(0.150195,0.005814,axis=y,segs=64) | move(-0.089633,2.731364,2.360668) | mat("Persimmon", color=(0.85098,0.301961,0.164706), roughness=0.78) | group("Lounge/Print")\r
Print_Blush_01 = extrude2d([(-0.789735,-0.406011),(0.789735,-0.406011),(0.789735,0.082365),(0.533919,0.00969),(0.353685,0.076551),(0.178296,0.039729),(-0.108528,0.214149),(-0.450585,0.093024),(-0.60078,0.172482),(-0.789735,0.02907)],0,0.003876) | rot(90,0,0) | move(-0.422,2.72555,2.194) | mat("Blush", color=(0.94902,0.666667,0.486275), roughness=0.78) | group("Lounge/Print")\r
Print_Mist_01 = extrude2d([(-0.789735,-0.406011),(0.789735,-0.406011),(0.789735,0.017442),(0.607563,0.057171),(0.250002,-0.050388),(0.062016,-0.021318),(-0.099807,-0.035853),(-0.335274,0.040698),(-0.479655,0.079458),(-0.789735,-0.034884)],0,0.003876) | rot(90,0,0) | move(-0.422,2.720705,2.194) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Lounge/Print")\r
Print_Sage_01 = extrude2d([(-0.789735,-0.406011),(0.789735,-0.406011),(0.789735,-0.015504),(0.572679,-0.093993),(0.32946,-0.079458),(0.158916,-0.111435),(-0.069768,-0.122094),(-0.296514,-0.042636),(-0.531981,-0.050388),(-0.789735,-0.00969)],0,0.003876) | rot(90,0,0) | move(-0.422,2.71586,2.194) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Lounge/Print")\r
Print_Fir_01 = extrude2d([(-0.789735,-0.406011),(0.789735,-0.406011),(0.789735,-0.097869),(0.42636,-0.160854),(0.070737,-0.240312),(-0.233529,-0.200583),(-0.353685,-0.147288),(-0.598842,-0.134691),(-0.789735,-0.03876)],0,0.003876) | rot(90,0,0) | move(-0.422,2.711015,2.194) | mat("Fir", color=(0.137255,0.341176,0.321569), roughness=0.78) | group("Lounge/Print")\r
Print_Ink_01 = extrude2d([(-0.789735,-0.406011),(0.789735,-0.406011),(0.789735,-0.195738),(0.625005,-0.230622),(0.340119,-0.304266),(0.18411,-0.322677),(-0.149226,-0.268413),(-0.352716,-0.23256),(-0.57171,-0.245157),(-0.789735,-0.187017)],0,0.003876) | rot(90,0,0) | move(-0.422,2.70617,2.194) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Lounge/Print")\r
Print_Ivory_01 = box(0.23256,0.003876,0.015504) | move(-0.93557,2.732333,2.448847) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Lounge/Print")\r
Print_Ivory_02 = box(0.11628,0.003876,0.015504) | move(-0.744677,2.732333,2.448847) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Lounge/Print")\r
Print_Ivory_03 = box(0.22287,0.003876,0.015504) | move(0.12064,2.732333,2.325784) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Lounge/Print")\r
Print_Ink_02 = extrude2d([(-0.043605,0),(0.043605,0),(0,0.100738)],0,0.007) | rot(90,0,0) | move(-1.130339,2.700356,1.923649) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Lounge/Print")\r
Print_Ink_03 = extrude2d([(-0.043605,0),(0.043605,0),(0,0.132623)],0,0.007) | rot(90,0,0) | move(-1.070261,2.700356,1.923649) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Lounge/Print")\r
Print_Ink_04 = extrude2d([(-0.043605,0),(0.043605,0),(0,0.141129)],0,0.007) | rot(90,0,0) | move(-1.010183,2.700356,1.923649) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Lounge/Print")\r
Print_Ink_05 = extrude2d([(-0.043605,0),(0.043605,0),(0,0.229103)],0,0.007) | rot(90,0,0) | move(-0.950105,2.700356,1.923649) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Lounge/Print")\r
Print_Ink_06 = extrude2d([(-0.043605,0),(0.043605,0),(0,0.184389)],0,0.007) | rot(90,0,0) | move(-0.890027,2.700356,1.923649) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Lounge/Print")\r
Print_Ink_07 = extrude2d([(-0.043605,0),(0.043605,0),(0,0.205392)],0,0.007) | rot(90,0,0) | move(-0.829949,2.700356,1.923649) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Lounge/Print")\r
\r
# Library/HiFi\r
HiFi_Shadow_01 = cyl(0.036,0.2,axis=z,segs=32) | move(1.808,2.29,0.501) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_02 = cyl(0.036,0.2,axis=z,segs=32) | move(1.808,2.606,0.501) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_03 = cyl(0.036,0.2,axis=z,segs=32) | move(3.055,2.29,0.501) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_04 = cyl(0.036,0.2,axis=z,segs=32) | move(3.055,2.606,0.501) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Walnut_01 = box(1.722,0.472,0.55) | bevel(all,0.016,3) | move(2.45,2.46,0.8) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Library/HiFi")\r
HiFi_Oak_01 = box(1.76,0.504,0.043) | bevel(all,0.008,3) | move(2.45,2.444,1.078) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Library/HiFi")\r
HiFi_Teak_01 = box(0.53,0.06,0.46) | bevel(all,0.005,3) | move(1.893,2.209,0.797) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_01 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.658,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_02 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.705,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_03 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.752,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_04 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.799,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_05 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.846,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_06 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.893,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_07 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.94,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_08 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(1.987,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_09 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.034,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_10 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.081,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_11 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.128,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_Teak_02 = box(0.53,0.06,0.46) | bevel(all,0.005,3) | move(3.006,2.209,0.797) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_12 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.771,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_13 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.818,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_14 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.865,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_15 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.912,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_16 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(2.959,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_17 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(3.006,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_18 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(3.053,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_19 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(3.1,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_20 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(3.147,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_21 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(3.194,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_OakEdge_22 = box(0.025,0.022,0.434) | bevel(all,0.003,3) | move(3.241,2.171,0.797) | mat("OakEdge", color=(0.807843,0.6,0.4), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_05 = box(0.544,0.085,0.444) | move(2.451,2.203,0.797) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_06 = box(0.024,0.119,0.361792) | move(2.225,2.14,0.777) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Clay_01 = box(0.024,0.119,0.322312) | move(2.256,2.14,0.777) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_01 = box(0.024,0.119,0.364975) | move(2.287,2.14,0.777) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_07 = box(0.024,0.119,0.336752) | move(2.318,2.14,0.777) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_02 = box(0.024,0.119,0.362601) | move(2.349,2.14,0.777) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Charcoal_01 = box(0.024,0.119,0.308562) | move(2.38,2.14,0.777) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_03 = box(0.024,0.119,0.322837) | move(2.411,2.14,0.777) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_04 = box(0.024,0.119,0.360144) | move(2.442,2.14,0.777) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Walnut_02 = box(0.024,0.119,0.350276) | move(2.473,2.14,0.777) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Library/HiFi")\r
HiFi_Charcoal_02 = box(0.024,0.119,0.319704) | move(2.504,2.14,0.777) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_05 = box(0.024,0.119,0.365024) | move(2.535,2.14,0.777) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_06 = box(0.024,0.119,0.357673) | move(2.566,2.14,0.777) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_08 = box(0.024,0.119,0.354753) | move(2.597,2.14,0.777) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Teak_03 = box(0.57,0.402,0.095) | bevel(all,0.011,3) | move(2.482,2.425,1.148) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Library/HiFi")\r
HiFi_Charcoal_03 = cyl(0.179,0.029,axis=z,segs=32) | move(2.428,2.434,1.202) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Black_01 = cyl(0.165,0.012,axis=z,segs=32) | move(2.428,2.434,1.219) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Library/HiFi")\r
HiFi_Rust_01 = cyl(0.057,0.012,axis=z,segs=32) | move(2.428,2.434,1.229) | mat("Rust", color=(0.768627,0.360784,0.215686), roughness=0.78) | group("Library/HiFi")\r
HiFi_Gold_01 = cyl(0.007,0.02,axis=z,segs=32) | move(2.428,2.434,1.239) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/HiFi")\r
HiFi_Gold_02 = cyl(0.008,0.258422,axis=z,segs=10) | rot(0,93.105515,-116.465752) | move(2.6225,2.4375,1.266) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/HiFi")\r
HiFi_Black_02 = cyl(0.028,0.08,axis=z,segs=32) | move(2.68,2.553,1.229) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_09 = box(0.277,0.292,0.422) | bevel(all,0.011,3) | move(1.927,2.441,1.309) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Black_03 = box(0.249,0.015,0.398) | move(1.927,2.292,1.309) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Library/HiFi")\r
HiFi_Gold_03 = cyl(0.092,0.021,axis=y,segs=32) | move(1.927,2.276,1.247) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/HiFi")\r
HiFi_Charcoal_04 = cyl(0.0828,0.016,axis=y,segs=32) | move(1.927,2.264,1.247) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Wenge_01 = sphere(1,segs=16,rings=10) | scale(0.03956,0.019,0.03956) | move(1.927,2.251,1.247) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Library/HiFi")\r
HiFi_Gold_04 = cyl(0.048,0.021,axis=y,segs=32) | move(1.927,2.276,1.413) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/HiFi")\r
HiFi_Charcoal_05 = cyl(0.0432,0.016,axis=y,segs=32) | move(1.927,2.264,1.413) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Wenge_02 = sphere(1,segs=16,rings=10) | scale(0.02064,0.019,0.02064) | move(1.927,2.251,1.413) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Library/HiFi")\r
HiFi_Shadow_10 = box(0.277,0.292,0.422) | bevel(all,0.011,3) | move(3.027,2.441,1.309) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Library/HiFi")\r
HiFi_Black_04 = box(0.249,0.015,0.398) | move(3.027,2.292,1.309) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Library/HiFi")\r
HiFi_Gold_05 = cyl(0.092,0.021,axis=y,segs=32) | move(3.027,2.276,1.247) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/HiFi")\r
HiFi_Charcoal_06 = cyl(0.0828,0.016,axis=y,segs=32) | move(3.027,2.264,1.247) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Wenge_03 = sphere(1,segs=16,rings=10) | scale(0.03956,0.019,0.03956) | move(3.027,2.251,1.247) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Library/HiFi")\r
HiFi_Gold_06 = cyl(0.048,0.021,axis=y,segs=32) | move(3.027,2.276,1.413) | mat("Gold", color=(0.870588,0.67451,0.321569), metallic=0.64, roughness=0.34) | group("Library/HiFi")\r
HiFi_Charcoal_07 = cyl(0.0432,0.016,axis=y,segs=32) | move(3.027,2.264,1.413) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Wenge_04 = sphere(1,segs=16,rings=10) | scale(0.02064,0.019,0.02064) | move(3.027,2.251,1.413) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Library/HiFi")\r
HiFi_Walnut_03 = box(1.15412,0.03538,0.65697) | move(2.603,2.76,2.09) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ash_01 = box(1.1224,0.00305,0.62708) | move(2.603,2.7417,2.09) | mat("Ash", color=(0.890196,0.705882,0.509804), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_07 = box(1.10105,0.00305,0.61366) | move(2.603,2.73926,2.09) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_01 = box(0.99491,0.00366,0.51301) | move(2.603,2.73621,2.09) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
HiFi_Cream_08 = cyl(0.09455,0.00366,axis=y,segs=64) | move(2.81223,2.73316,2.19492) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Library/HiFi")\r
HiFi_Blue_01 = extrude2d([(-0.49715,-0.25559),(0.49715,-0.25559),(0.49715,0.05185),(0.33611,0.0061),(0.22265,0.04819),(0.11224,0.02501),(-0.06832,0.13481),(-0.28365,0.05856),(-0.3782,0.10858),(-0.49715,0.0183)],0,0.00244) | rot(90,0,0) | move(2.603,2.7295,2.09) | mat("Blue", color=(0.278431,0.411765,0.490196), roughness=0.78) | group("Library/HiFi")\r
HiFi_Sea_01 = extrude2d([(-0.49715,-0.25559),(0.49715,-0.25559),(0.49715,0.01098),(0.38247,0.03599),(0.15738,-0.03172),(0.03904,-0.01342),(-0.06283,-0.02257),(-0.21106,0.02562),(-0.30195,0.05002),(-0.49715,-0.02196)],0,0.00244) | rot(90,0,0) | move(2.603,2.72645,2.09) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Library/HiFi")\r
HiFi_Fir_01 = extrude2d([(-0.49715,-0.25559),(0.49715,-0.25559),(0.49715,-0.00976),(0.36051,-0.05917),(0.2074,-0.05002),(0.10004,-0.07015),(-0.04392,-0.07686),(-0.18666,-0.02684),(-0.33489,-0.03172),(-0.49715,-0.0061)],0,0.00244) | rot(90,0,0) | move(2.603,2.7234,2.09) | mat("Fir", color=(0.137255,0.341176,0.321569), roughness=0.78) | group("Library/HiFi")\r
HiFi_Fir_02 = extrude2d([(-0.49715,-0.25559),(0.49715,-0.25559),(0.49715,-0.06161),(0.2684,-0.10126),(0.04453,-0.15128),(-0.14701,-0.12627),(-0.22265,-0.09272),(-0.37698,-0.08479),(-0.49715,-0.0244)],0,0.00244) | rot(90,0,0) | move(2.603,2.72035,2.09) | mat("Fir", color=(0.137255,0.341176,0.321569), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_02 = extrude2d([(-0.49715,-0.25559),(0.49715,-0.25559),(0.49715,-0.12322),(0.39345,-0.14518),(0.21411,-0.19154),(0.1159,-0.20313),(-0.09394,-0.16897),(-0.22204,-0.1464),(-0.3599,-0.15433),(-0.49715,-0.11773)],0,0.00244) | rot(90,0,0) | move(2.603,2.7173,2.09) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ivory_01 = box(0.1464,0.00244,0.00976) | move(2.2797,2.73377,2.25043) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ivory_02 = box(0.0732,0.00244,0.00976) | move(2.39987,2.73377,2.25043) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ivory_03 = box(0.1403,0.00244,0.00976) | move(2.9446,2.73377,2.17296) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_03 = extrude2d([(-0.02745,0),(0.02745,0),(0,0.076437)],0,0.007) | rot(90,0,0) | move(2.15709,2.71364,1.91981) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_04 = extrude2d([(-0.02745,0),(0.02745,0),(0,0.139681)],0,0.007) | rot(90,0,0) | move(2.19491,2.71364,1.91981) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_05 = extrude2d([(-0.02745,0),(0.02745,0),(0,0.098766)],0,0.007) | rot(90,0,0) | move(2.23273,2.71364,1.91981) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_06 = extrude2d([(-0.02745,0),(0.02745,0),(0,0.098731)],0,0.007) | rot(90,0,0) | move(2.27055,2.71364,1.91981) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_07 = extrude2d([(-0.02745,0),(0.02745,0),(0,0.087531)],0,0.007) | rot(90,0,0) | move(2.30837,2.71364,1.91981) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
HiFi_Ink_08 = extrude2d([(-0.02745,0),(0.02745,0),(0,0.080518)],0,0.007) | rot(90,0,0) | move(2.34619,2.71364,1.91981) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Library/HiFi")\r
\r
# Lounge/Lantern\r
Lantern_Walnut_01 = cyl(0.215,0.08,axis=z,segs=32) | move(1.18,2.227,0.44) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Brass_01 = cyl(0.021,1.092,axis=z,segs=32) | move(1.18,2.227,0.971) | mat("Brass", color=(0.686275,0.454902,0.239216), metallic=0.64, roughness=0.34) | group("Lounge/Lantern")\r
Lantern_Glow_01 = sphere(1,segs=32,rings=10) | scale(0.269,0.269,0.423) | move(1.18,2.227,1.776) | mat("Glow", color=(1,0.894118,0.643137), emissive=(1,0.56,0.16)) | group("Lounge/Lantern")\r
Lantern_Flax_01 = torus(0.119838,0.0045,segs=32,rings=8) | move(1.18,2.227,1.398) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_02 = torus(0.178201,0.0045,segs=32,rings=8) | move(1.18,2.227,1.461) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_03 = torus(0.214447,0.0045,segs=32,rings=8) | move(1.18,2.227,1.524) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_04 = torus(0.238866,0.0045,segs=32,rings=8) | move(1.18,2.227,1.587) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_05 = torus(0.25488,0.0045,segs=32,rings=8) | move(1.18,2.227,1.65) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_06 = torus(0.264022,0.0045,segs=32,rings=8) | move(1.18,2.227,1.713) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_07 = torus(0.267,0.0045,segs=32,rings=8) | move(1.18,2.227,1.776) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_08 = torus(0.264022,0.0045,segs=32,rings=8) | move(1.18,2.227,1.839) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_09 = torus(0.25488,0.0045,segs=32,rings=8) | move(1.18,2.227,1.902) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_10 = torus(0.238866,0.0045,segs=32,rings=8) | move(1.18,2.227,1.965) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_11 = torus(0.214447,0.0045,segs=32,rings=8) | move(1.18,2.227,2.028) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_12 = torus(0.178201,0.0045,segs=32,rings=8) | move(1.18,2.227,2.091) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Flax_13 = torus(0.119838,0.0045,segs=32,rings=8) | move(1.18,2.227,2.154) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Lounge/Lantern")\r
Lantern_Walnut_02 = cyl(0.066,0.025,axis=z,segs=32) | move(1.18,2.227,2.199) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Lounge/Lantern")\r
\r
# Lounge/Garden\r
Garden_Oat_01 = revolve([(0,0),(0.153104,0),(0.199582,0.391851),(0.213252,0.396157),(0.213252,0.430605),(0.176343,0.430605),(0.176343,0.373191),(0,0.373191)],segs=24) | move(-2.723,1.688,0.4) | mat("Oat", color=(0.839216,0.713725,0.572549), roughness=0.78) | group("Lounge/Garden")\r
Garden_Soil_01 = cyl(0.176343,0.009,axis=z,segs=32) | move(-2.723,1.688,0.792329) | mat("Soil", color=(0.282353,0.219608,0.188235), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_01 = cyl(0.008202,0.792268,axis=z,segs=6) | rot(0,12.320738,0) | move(-2.638471,1.688,1.16977) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_01 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(41.33266,-1.90959,0) | move(-2.526894,1.688,1.56635) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_02 = cyl(0.008202,0.518911,axis=z,segs=6) | rot(0,22.866022,137.507579) | move(-2.79734,1.756102,1.021826) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_02 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(13.063712,-10.479154,137.507579) | move(-2.895469,1.845997,1.270462) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_03 = cyl(0.008202,0.390346,axis=z,segs=6) | rot(0,33.356133,-84.984842) | move(-2.713619,1.581097,0.945782) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_04 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(41.343275,-40.61795,275.015158) | move(-2.701235,1.439984,1.118373) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_05 = cyl(0.008202,0.646964,axis=z,segs=6) | rot(0,31.462193,52.522737) | move(-2.620272,1.821988,1.058685) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_01 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(32.690397,-22.546017,412.522737) | move(-2.484671,1.998852,1.344179) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_06 = cyl(0.008202,0.664743,axis=z,segs=6) | rot(0,16.292244,-169.969684) | move(-2.814817,1.67176,1.101785) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_01 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(-3.902919,-8.452294,550.030316) | move(-2.936016,1.650323,1.430378) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_07 = cyl(0.008202,0.754207,axis=z,segs=6) | rot(0,18.157877,-32.462105) | move(-2.623844,1.624923,1.141084) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_02 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(18.515252,-15.829256,687.537895) | move(-2.492957,1.54166,1.508977) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_08 = cyl(0.008202,0.769619,axis=z,segs=6) | rot(0,12.250454,105.045474) | move(-2.744195,1.766852,1.158807) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_03 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(-14.179999,-39.23027,825.045474) | move(-2.772173,1.870937,1.544424) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_09 = cyl(0.008202,0.567135,axis=z,segs=6) | rot(0,27.507498,-117.446947) | move(-2.783367,1.571772,1.03427) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_02 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(-40.873058,-30.849036,962.553053) | move(-2.863053,1.418352,1.295349) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_10 = cyl(0.008202,0.478788,axis=z,segs=6) | rot(0,33.303957,20.060632) | move(-2.599528,1.733088,0.982838) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_03 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(18.030737,-63.312692,1100.060632) | move(-2.436545,1.792604,1.192486) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_11 = cyl(0.008202,0.602113,axis=z,segs=6) | rot(0,25.190531,157.568211) | move(-2.841443,1.736896,1.055185) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_04 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(-42.2761,-9.088185,1237.568211) | move(-2.997788,1.801438,1.33718) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_12 = cyl(0.008202,0.836168,axis=z,segs=6) | rot(0,10.755183,-64.92421) | move(-2.689934,1.617334,1.1935) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_03 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(29.311493,-41.511134,1375.07579) | move(-2.646287,1.524054,1.613808) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_13 = cyl(0.008202,0.574311,axis=z,segs=6) | rot(0,29.166509,72.583369) | move(-2.681112,1.821529,1.033506) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_04 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(-30.718602,-24.53521,1512.583369) | move(-2.62582,1.997787,1.293821) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_14 = cyl(0.008202,0.862249,axis=z,segs=6) | rot(0,8.951255,-149.909052) | move(-2.78104,1.654368,1.208634) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_05 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(36.530183,-0.401432,1650.090948) | move(-2.857653,1.609973,1.644077) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_15 = cyl(0.008202,0.523319,axis=z,segs=6) | rot(0,32.634293,-12.401473) | move(-2.585186,1.657696,1.003111) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_05 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(16.642308,-36.9198,1787.598527) | move(-2.403272,1.617695,1.233031) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_16 = cyl(0.008202,0.560286,axis=z,segs=6) | rot(0,42.877781,125.106106) | move(-2.832624,1.843944,0.988051) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_06 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(-36.570979,-8.996564,1925.106106) | move(-2.977328,2.04979,1.202911) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_17 = cyl(0.008202,0.516273,axis=z,segs=6) | rot(0,28.788789,-97.386315) | move(-2.738982,1.564718,1.008991) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_04 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(16.854023,-57.405563,2062.613685) | move(-2.760077,1.401985,1.244791) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_18 = cyl(0.008202,0.507731,axis=z,segs=6) | rot(0,48.557218,40.121264) | move(-2.57748,1.810632,0.950786) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_06 = sphere(1,segs=10,rings=10) | scale(0.170875,0.077919,0.019138) | rot(-32.8233,6.787473,2200.121264) | move(-2.385392,1.972506,1.128382) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Clay_01 = revolve([(0,0),(0.05264,0),(0.06862,0.134725),(0.07332,0.136206),(0.07332,0.14805),(0.06063,0.14805),(0.06063,0.12831),(0,0.12831)],segs=24) | move(0.7,-0.221,0.435) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Lounge/Garden")\r
Garden_Soil_02 = cyl(0.06063,0.009,axis=z,segs=32) | move(0.7,-0.221,0.56989) | mat("Soil", color=(0.282353,0.219608,0.188235), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_19 = cyl(0.00282,0.204889,axis=z,segs=6) | rot(0,34.944773,0) | move(0.758679,-0.221,0.650574) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_07 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-42.449777,-27.133701,0) | move(0.836135,-0.221,0.737838) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_20 = cyl(0.00282,0.178753,axis=z,segs=6) | rot(0,20.001178,137.507579) | move(0.677458,-0.20035,0.650586) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_08 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-33.29891,-10.667959,137.507579) | move(0.647704,-0.173092,0.737862) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_21 = cyl(0.00282,0.231335,axis=z,segs=6) | rot(0,15.601986,-84.984842) | move(0.70272,-0.25199,0.678006) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_05 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-16.032201,-54.681231,275.015158) | move(0.706309,-0.292897,0.792701) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_22 = cyl(0.00282,0.263973,axis=z,segs=6) | rot(0,18.49752,52.522737) | move(0.725478,-0.187769,0.691768) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_06 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(11.2713,-60.485889,412.522737) | move(0.75911,-0.143903,0.820226) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_23 = cyl(0.00282,0.185215,axis=z,segs=6) | rot(0,29.298952,-169.969684) | move(0.655374,-0.228893,0.647361) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_07 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-42.537866,-17.384025,550.030316) | move(0.596467,-0.239312,0.731412) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_24 = cyl(0.00282,0.192434,axis=z,segs=6) | rot(0,24.383248,-32.462105) | move(0.733515,-0.24232,0.654235) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Leaf_08 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-23.806115,-30.953374,687.537895) | move(0.777755,-0.270463,0.745159) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_25 = cyl(0.00282,0.194052,axis=z,segs=6) | rot(0,31.472167,105.045474) | move(0.68685,-0.172081,0.649353) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_07 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-16.581809,1.013912,825.045474) | move(0.669493,-0.107507,0.735396) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_26 = cyl(0.00282,0.257415,axis=z,segs=6) | rot(0,16.482267,-117.446947) | move(0.683168,-0.253406,0.690018) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_09 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(32.894512,2.219441,962.553053) | move(0.660951,-0.296183,0.816727) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_27 = cyl(0.00282,0.252754,axis=z,segs=6) | rot(0,12.597428,20.060632) | move(0.725891,-0.211546,0.689935) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Jade_10 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(26.468089,-62.589935,1100.060632) | move(0.760066,-0.199066,0.81656) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_28 = cyl(0.00282,0.212966,axis=z,segs=6) | rot(0,28.839832,157.568211) | move(0.652523,-0.201401,0.659876) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Lime_08 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-9.900115,-32.524281,1237.568211) | move(0.589853,-0.175529,0.756442) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_29 = cyl(0.00282,0.20508,axis=z,segs=6) | rot(0,22.986923,-64.92421) | move(0.716971,-0.25727,0.660998) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
Garden_Ivy_30 = sphere(1,segs=10,rings=10) | scale(0.05875,0.02679,0.00658) | rot(-27.899441,-29.639662,1375.07579) | move(0.739373,-0.305146,0.758685) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Lounge/Garden")\r
\r
# Studio/Workbench\r
Workbench_Oak_01 = box(0.891,2.706,0.081) | bevel(all,0.026,3) | move(2.943,-0.179,1.152) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Walnut_01 = box(0.09,2.492,0.193) | bevel(all,0.005,3) | move(3.224,-0.173,0.998) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Teak_01 = cyl(0.043,0.729,axis=z,segs=12) | rot(0,0,0) | move(2.656,1.044,0.7715) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Teak_02 = cyl(0.043,0.729,axis=z,segs=12) | rot(0,0,0) | move(3.252,1.044,0.7715) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Teak_03 = box(0.653,0.12,0.173) | bevel(all,0.007,3) | move(2.957,1.044,1.021) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Teak_04 = cyl(0.043,0.729,axis=z,segs=12) | rot(0,0,0) | move(2.656,-1.399,0.7715) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Teak_05 = cyl(0.043,0.729,axis=z,segs=12) | rot(0,0,0) | move(3.252,-1.399,0.7715) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Teak_06 = box(0.653,0.12,0.173) | bevel(all,0.007,3) | move(2.957,-1.399,1.021) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Oak_02 = box(0.679,0.568,0.631) | bevel(all,0.011,3) | move(2.929,0.779,0.785) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Honey_01 = box(0.03,0.522,0.186) | bevel(all,0.006,3) | move(2.576,0.78,0.58) | mat("Honey", color=(0.835294,0.635294,0.423529), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Shadow_01 = box(0.034,0.162,0.024) | bevel(all,0.006,3) | move(2.546,0.78,0.621) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Honey_02 = box(0.03,0.522,0.186) | bevel(all,0.006,3) | move(2.576,0.78,0.78) | mat("Honey", color=(0.835294,0.635294,0.423529), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Shadow_02 = box(0.034,0.162,0.024) | bevel(all,0.006,3) | move(2.546,0.78,0.821) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Honey_03 = box(0.03,0.522,0.186) | bevel(all,0.006,3) | move(2.576,0.78,0.98) | mat("Honey", color=(0.835294,0.635294,0.423529), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Shadow_03 = box(0.034,0.162,0.024) | bevel(all,0.006,3) | move(2.546,0.78,1.021) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Studio/Workbench")\r
Workbench_Pine_01 = box(0.43,1.071,0.018) | bevel(vertical,0.036,3) | move(2.746,-0.267,1.203) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Studio/Workbench")\r
\r
# Studio/Terminal\r
Terminal_Ink_01 = box(0.21,0.352,0.053) | bevel(all,0.017,3) | move(3.128,-0.267,1.22) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Ink_02 = box(0.081,0.113,0.424) | bevel(all,0.011,3) | move(3.162,-0.267,1.443) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Charcoal_01 = box(0.077,1.254,0.692) | bevel(all,0.032,3) | move(3.063,-0.267,1.647) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Black_01 = box(0.016,1.236,0.666) | bevel(all,0.007,3) | move(3.021,-0.267,1.647) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_01 = box(0.006,1.19,0.613) | move(3.011,-0.267,1.651) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_ScreenGlow_01 = cyl(0.112,0.005,axis=x,segs=40) | move(3.004,-0.57,1.736) | mat("ScreenGlow", color=(0.901961,0.494118,0.364706), emissive=(0.8,0.20,0.05)) | group("Studio/Terminal")\r
Terminal_Screen_02 = box(0.002,0.232,0.002) | move(3,-0.572,1.731) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_03 = box(0.002,0.232,0.0026) | move(3,-0.572,1.718) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_04 = box(0.002,0.232,0.0032) | move(3,-0.572,1.705) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_05 = box(0.002,0.232,0.0038) | move(3,-0.572,1.692) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_06 = box(0.002,0.232,0.0044) | move(3,-0.572,1.679) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_07 = box(0.002,0.232,0.005) | move(3,-0.572,1.666) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_08 = box(0.002,0.232,0.0056) | move(3,-0.572,1.653) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Screen_09 = box(0.002,0.232,0.0062) | move(3,-0.572,1.64) | mat("Screen", color=(0.098039,0.164706,0.215686), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_01 = box(0.006,0.0238,0.173) | move(3,-0.35,1.4365) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_01 = box(0.005,0.022,0.005) | move(2.995,-0.35,1.52) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_02 = box(0.006,0.0238,0.207425) | move(3,-0.373,1.453713) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_02 = box(0.005,0.022,0.005) | move(2.995,-0.373,1.554425) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_03 = box(0.006,0.0238,0.204736) | move(3,-0.396,1.452368) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_03 = box(0.005,0.022,0.005) | move(2.995,-0.396,1.551736) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_04 = box(0.006,0.0238,0.165292) | move(3,-0.419,1.432646) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_04 = box(0.005,0.022,0.005) | move(2.995,-0.419,1.512292) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_05 = box(0.006,0.0238,0.119285) | move(3,-0.442,1.409642) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_05 = box(0.005,0.022,0.005) | move(2.995,-0.442,1.466285) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_06 = box(0.006,0.0238,0.10067) | move(3,-0.465,1.400335) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_06 = box(0.005,0.022,0.005) | move(2.995,-0.465,1.44767) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_07 = box(0.006,0.0238,0.117881) | move(3,-0.488,1.40894) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_07 = box(0.005,0.022,0.005) | move(2.995,-0.488,1.464881) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_08 = box(0.006,0.0238,0.148197) | move(3,-0.511,1.424099) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_08 = box(0.005,0.022,0.005) | move(2.995,-0.511,1.495197) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_09 = box(0.006,0.0238,0.16052) | move(3,-0.534,1.43026) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_09 = box(0.005,0.022,0.005) | move(2.995,-0.534,1.50752) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_10 = box(0.006,0.0238,0.14483) | move(3,-0.557,1.422415) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_10 = box(0.005,0.022,0.005) | move(2.995,-0.557,1.49183) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_11 = box(0.006,0.0238,0.120627) | move(3,-0.58,1.410314) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_11 = box(0.005,0.022,0.005) | move(2.995,-0.58,1.467627) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_12 = box(0.006,0.0238,0.116698) | move(3,-0.603,1.408349) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_12 = box(0.005,0.022,0.005) | move(2.995,-0.603,1.463698) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_13 = box(0.006,0.0238,0.141733) | move(3,-0.626,1.420867) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_13 = box(0.005,0.022,0.005) | move(2.995,-0.626,1.488733) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_14 = box(0.006,0.0238,0.174026) | move(3,-0.649,1.437013) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_14 = box(0.005,0.022,0.005) | move(2.995,-0.649,1.521026) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_15 = box(0.006,0.0238,0.1805) | move(3,-0.672,1.44025) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_15 = box(0.005,0.022,0.005) | move(2.995,-0.672,1.5275) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_16 = box(0.006,0.0238,0.147594) | move(3,-0.695,1.423797) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_16 = box(0.005,0.022,0.005) | move(2.995,-0.695,1.494594) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_17 = box(0.006,0.0238,0.095094) | move(3,-0.718,1.397547) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_17 = box(0.005,0.022,0.005) | move(2.995,-0.718,1.442094) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_18 = box(0.006,0.0238,0.059721) | move(3,-0.741,1.379861) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_18 = box(0.005,0.022,0.005) | move(2.995,-0.741,1.406721) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_19 = box(0.006,0.0238,0.063437) | move(3,-0.764,1.381718) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_19 = box(0.005,0.022,0.005) | move(2.995,-0.764,1.410437) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_20 = box(0.006,0.0238,0.095601) | move(3,-0.787,1.397801) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_20 = box(0.005,0.022,0.005) | move(2.995,-0.787,1.442601) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_21 = box(0.006,0.0238,0.125103) | move(3,-0.81,1.412551) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_21 = box(0.005,0.022,0.005) | move(2.995,-0.81,1.472103) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_22 = box(0.006,0.0238,0.130521) | move(3,-0.833,1.415261) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_22 = box(0.005,0.022,0.005) | move(2.995,-0.833,1.477521) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_23 = box(0.006,0.080248,0.012) | move(3.002,0.205876,1.874) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sage_01 = box(0.006,0.03971,0.012) | move(3.002,0.131897,1.874) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Pixel_01 = box(0.006,0.040912,0.012) | move(3.002,0.077586,1.874) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Sage_02 = box(0.006,0.036075,0.012) | move(3.002,0.227963,1.842) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Pixel_02 = box(0.006,0.06809,0.012) | move(3.002,0.16188,1.842) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_ScreenGlow_02 = box(0.006,0.072071,0.012) | move(3.002,0.0778,1.842) | mat("ScreenGlow", color=(0.901961,0.494118,0.364706), emissive=(0.8,0.20,0.05)) | group("Studio/Terminal")\r
Terminal_Pixel_03 = box(0.006,0.090193,0.012) | move(3.002,-0.017331,1.842) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Mist_24 = box(0.006,0.088018,0.012) | move(3.002,0.201991,1.81) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sage_03 = box(0.006,0.049418,0.012) | move(3.002,0.119273,1.81) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_25 = box(0.006,0.040387,0.012) | move(3.002,0.06037,1.81) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_26 = box(0.006,0.071928,0.012) | move(3.002,0.159036,1.778) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sage_04 = box(0.006,0.055857,0.012) | move(3.002,0.081144,1.778) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Pixel_04 = box(0.006,0.051518,0.012) | move(3.002,0.169241,1.746) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Pixel_05 = box(0.006,0.078683,0.012) | move(3.002,0.090141,1.746) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Pixel_06 = box(0.006,0.042795,0.012) | move(3.002,0.015402,1.746) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Pixel_07 = box(0.006,0.080856,0.012) | move(3.002,-0.060423,1.746) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_ScreenGlow_03 = box(0.006,0.089458,0.012) | move(3.002,0.150271,1.714) | mat("ScreenGlow", color=(0.901961,0.494118,0.364706), emissive=(0.8,0.20,0.05)) | group("Studio/Terminal")\r
Terminal_Mist_27 = box(0.006,0.036643,0.012) | move(3.002,0.073221,1.714) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Ivory_01 = box(0.006,0.036841,0.012) | move(3.002,0.022479,1.714) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Pixel_08 = box(0.006,0.044565,0.012) | move(3.002,-0.032224,1.714) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Ivory_02 = box(0.006,0.061876,0.012) | move(3.002,0.215062,1.682) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Ivory_03 = box(0.006,0.077769,0.012) | move(3.002,0.131239,1.682) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Pixel_09 = box(0.006,0.070009,0.012) | move(3.002,0.04335,1.682) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Pixel_10 = box(0.006,0.034879,0.012) | move(3.002,0.22856,1.65) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Ivory_04 = box(0.006,0.072264,0.012) | move(3.002,0.160989,1.65) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_ScreenGlow_04 = box(0.006,0.040071,0.012) | move(3.002,0.225964,1.618) | mat("ScreenGlow", color=(0.901961,0.494118,0.364706), emissive=(0.8,0.20,0.05)) | group("Studio/Terminal")\r
Terminal_Ivory_05 = box(0.006,0.076101,0.012) | move(3.002,0.153878,1.618) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_28 = box(0.006,0.087277,0.012) | move(3.002,0.058189,1.618) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Pixel_11 = box(0.006,0.046266,0.012) | move(3.002,-0.022582,1.618) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Pixel_12 = box(0.006,0.070154,0.012) | move(3.002,0.159923,1.586) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Ivory_06 = box(0.006,0.090085,0.012) | move(3.002,0.065804,1.586) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_29 = box(0.006,0.08049,0.012) | move(3.002,0.154755,1.554) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Ivory_07 = box(0.006,0.061595,0.012) | move(3.002,0.069712,1.554) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_ScreenGlow_05 = box(0.006,0.055029,0.012) | move(3.002,-0.0026,1.554) | mat("ScreenGlow", color=(0.901961,0.494118,0.364706), emissive=(0.8,0.20,0.05)) | group("Studio/Terminal")\r
Terminal_ScreenGlow_06 = box(0.006,0.046025,0.012) | move(3.002,0.171987,1.522) | mat("ScreenGlow", color=(0.901961,0.494118,0.364706), emissive=(0.8,0.20,0.05)) | group("Studio/Terminal")\r
Terminal_ScreenGlow_07 = box(0.006,0.035655,0.012) | move(3.002,0.117147,1.522) | mat("ScreenGlow", color=(0.901961,0.494118,0.364706), emissive=(0.8,0.20,0.05)) | group("Studio/Terminal")\r
Terminal_Pixel_13 = box(0.006,0.039179,0.012) | move(3.002,0.06573,1.522) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Mist_30 = box(0.006,0.061056,0.012) | move(3.002,0.001612,1.522) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Pixel_14 = box(0.006,0.041304,0.012) | move(3.002,0.225348,1.49) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Pixel_15 = box(0.006,0.058585,0.012) | move(3.002,0.161403,1.49) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Terminal")\r
Terminal_Ivory_08 = box(0.006,0.047709,0.012) | move(3.002,0.094256,1.49) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_31 = box(0.006,0.039595,0.012) | move(3.002,0.226202,1.458) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Ivory_09 = box(0.006,0.087396,0.012) | move(3.002,0.148707,1.458) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Mist_32 = box(0.006,0.082113,0.012) | move(3.002,0.049952,1.458) | mat("Mist", color=(0.52549,0.709804,0.682353), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sage_05 = box(0.006,0.068578,0.012) | move(3.002,0.211711,1.426) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Ivory_10 = box(0.006,0.065928,0.012) | move(3.002,0.130458,1.426) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Sea_23 = box(0.006,0.021,0.494) | move(3.004,0.281,1.662) | mat("Sea", color=(0.223529,0.470588,0.537255), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Charcoal_02 = box(0.079,0.151,0.037) | bevel(all,0.01,3) | move(2.994,-0.267,1.979) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/Terminal")\r
Terminal_Black_02 = cyl(0.013,0.013,axis=x,segs=32) | move(2.953,-0.267,1.979) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/Terminal")\r
\r
# Studio/Keys\r
Keys_Wenge_01 = box(0.181,0.459,0.034) | bevel(all,0.01,3) | move(2.748,-0.208,1.23) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Studio/Keys")\r
Keys_Clay_01 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.012,1.256) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_01 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.0423,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_02 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.0726,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_03 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.1029,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_04 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.1332,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_05 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.1635,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_06 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.1938,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_07 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.2241,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_08 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.2544,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_09 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.2847,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_10 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.315,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_11 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.3453,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_12 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.3756,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_01 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.808,-0.4059,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_02 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.012,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_13 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.0423,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_14 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.0726,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_15 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.1029,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_16 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.1332,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_17 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.1635,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_18 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.1938,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_19 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.2241,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_20 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.2544,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_21 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.2847,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_22 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.315,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_23 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.3453,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_24 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.3756,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_03 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.777,-0.4059,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_04 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.012,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_25 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.0423,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_26 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.0726,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_27 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.1029,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_28 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.1332,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_29 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.1635,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_30 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.1938,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_31 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.2241,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_32 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.2544,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_33 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.2847,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_34 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.315,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_35 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.3453,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_36 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.3756,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Clay_02 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.746,-0.4059,1.256) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_05 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.012,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_37 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.0423,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_38 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.0726,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_39 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.1029,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_40 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.1332,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_41 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.1635,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_42 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.1938,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_43 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.2241,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_44 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.2544,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_45 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.2847,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_46 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.315,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_47 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.3453,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_48 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.3756,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_06 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.715,-0.4059,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_07 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.012,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_08 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.0423,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_09 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.0726,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_10 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.1029,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_11 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.315,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_12 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.3453,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_13 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.3756,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Sage_14 = box(0.026,0.026,0.02) | bevel(all,0.003,3) | move(2.684,-0.4059,1.256) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Studio/Keys")\r
Keys_Ivory_49 = box(0.025,0.176,0.019) | bevel(all,0.003,3) | move(2.684,-0.209,1.256) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Studio/Keys")\r
Keys_White_01 = sphere(1,segs=16,rings=10) | scale(0.066,0.042,0.036) | move(2.732,-0.607,1.237) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Studio/Keys")\r
Keys_Black_01 = box(0.024,0.006,0.004) | move(2.759,-0.607,1.273) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/Keys")\r
\r
# Studio/Nas\r
Nas_White_01 = box(0.445,0.396,0.409) | bevel(all,0.026,3) | move(3.039,-1.22,1.396) | mat("White", color=(1,0.972549,0.905882), roughness=0.78) | group("Studio/Nas")\r
Nas_Charcoal_01 = box(0.015,0.343,0.326) | bevel(all,0.005,3) | move(2.809,-1.22,1.385) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/Nas")\r
Nas_Smoke_01 = box(0.019,0.072,0.296) | bevel(all,0.008,3) | move(2.796,-1.096,1.384) | mat("Smoke", color=(0.4,0.447059,0.427451), roughness=0.78) | group("Studio/Nas")\r
Nas_Black_01 = box(0.011,0.037,0.133) | bevel(all,0.004,3) | move(2.782,-1.096,1.442) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/Nas")\r
Nas_Pixel_01 = cyl(0.009,0.013,axis=x,segs=12) | move(2.775,-1.096,1.281) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Nas")\r
Nas_Smoke_02 = box(0.019,0.072,0.296) | bevel(all,0.008,3) | move(2.796,-1.178,1.384) | mat("Smoke", color=(0.4,0.447059,0.427451), roughness=0.78) | group("Studio/Nas")\r
Nas_Black_02 = box(0.011,0.037,0.133) | bevel(all,0.004,3) | move(2.782,-1.178,1.442) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/Nas")\r
Nas_Pixel_02 = cyl(0.009,0.013,axis=x,segs=12) | move(2.775,-1.178,1.281) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Nas")\r
Nas_Smoke_03 = box(0.019,0.072,0.296) | bevel(all,0.008,3) | move(2.796,-1.26,1.384) | mat("Smoke", color=(0.4,0.447059,0.427451), roughness=0.78) | group("Studio/Nas")\r
Nas_Black_03 = box(0.011,0.037,0.133) | bevel(all,0.004,3) | move(2.782,-1.26,1.442) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/Nas")\r
Nas_Pixel_03 = cyl(0.009,0.013,axis=x,segs=12) | move(2.775,-1.26,1.281) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Nas")\r
Nas_Smoke_04 = box(0.019,0.072,0.296) | bevel(all,0.008,3) | move(2.796,-1.342,1.384) | mat("Smoke", color=(0.4,0.447059,0.427451), roughness=0.78) | group("Studio/Nas")\r
Nas_Black_04 = box(0.011,0.037,0.133) | bevel(all,0.004,3) | move(2.782,-1.342,1.442) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/Nas")\r
Nas_Pixel_04 = cyl(0.009,0.013,axis=x,segs=12) | move(2.775,-1.342,1.281) | mat("Pixel", color=(0.533333,0.894118,0.894118), emissive=(0.22,0.75,0.87)) | group("Studio/Nas")\r
Nas_Pearl_01 = revolve([(0,0),(0.039984,0),(0.052122,0.102334),(0.055692,0.103459),(0.055692,0.112455),(0.046053,0.112455),(0.046053,0.097461),(0,0.097461)],segs=24) | move(3.036,-1.213,1.601) | mat("Pearl", color=(0.984314,0.94902,0.847059), roughness=0.78) | group("Studio/Nas")\r
Nas_Soil_01 = cyl(0.046053,0.009,axis=z,segs=32) | move(3.036,-1.213,1.703459) | mat("Soil", color=(0.282353,0.219608,0.188235), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_01 = cyl(0.002142,0.138343,axis=z,segs=6) | rot(0,43.102578,0) | move(3.083265,-1.213,1.751464) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Leaf_01 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(-19.658099,3.455931,0) | move(3.145655,-1.213,1.804467) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_02 = cyl(0.002142,0.140996,axis=z,segs=6) | rot(0,51.818526,137.507579) | move(2.995138,-1.175567,1.744539) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Jade_01 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(30.849584,-11.308337,137.507579) | move(2.941201,-1.126156,1.790617) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_03 = cyl(0.002142,0.148414,axis=z,segs=6) | rot(0,29.906196,-84.984842) | move(3.039234,-1.249857,1.765286) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Jade_02 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(28.534797,-17.522437,275.015158) | move(3.043504,-1.298507,1.832111) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_04 = cyl(0.002142,0.220794,axis=z,segs=6) | rot(0,17.540746,52.522737) | move(3.056244,-1.186596,1.806224) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Leaf_02 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(41.344297,-1.711961,412.522737) | move(3.082967,-1.151742,1.913987) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_05 = cyl(0.002142,0.229553,axis=z,segs=6) | rot(0,16.442806,-169.969684) | move(3.004008,-1.218658,1.811042) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Leaf_03 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(-11.192154,-33.157681,550.030316) | move(2.961779,-1.226128,1.923624) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_06 = cyl(0.002142,0.144027,axis=z,segs=6) | rot(0,27.942377,-32.462105) | move(3.064472,-1.231112,1.764578) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Lime_01 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(41.822,-23.121219,687.537895) | move(3.102054,-1.25502,1.830695) | mat("Lime", color=(0.678431,0.74902,0.462745), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_07 = cyl(0.002142,0.166941,axis=z,segs=6) | rot(0,26.087138,105.045474) | move(3.026472,-1.177553,1.775927) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Jade_03 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(12.960931,-11.510527,825.045474) | move(3.013895,-1.130763,1.853393) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_08 = cyl(0.002142,0.152401,axis=z,segs=6) | rot(0,38.514576,-117.446947) | move(3.014128,-1.25511,1.760583) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Leaf_04 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(-4.577321,-19.973915,962.553053) | move(2.985258,-1.310695,1.822705) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_09 = cyl(0.002142,0.13694,axis=z,segs=6) | rot(0,30.488564,20.060632) | move(3.068632,-1.201084,1.759963) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Jade_04 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(-20.45701,-50.391579,1100.060632) | move(3.111706,-1.185355,1.821464) | mat("Jade", color=(0.501961,0.643137,0.337255), roughness=0.78) | group("Studio/Nas")\r
Nas_Ivy_10 = cyl(0.002142,0.208161,axis=z,segs=6) | rot(0,11.745709,157.568211) | move(3.016416,-1.204915,1.802861) | mat("Ivy", color=(0.188235,0.368627,0.254902), roughness=0.78) | group("Studio/Nas")\r
Nas_Leaf_05 = sphere(1,segs=10,rings=10) | scale(0.044625,0.020349,0.004998) | rot(-26.528845,-27.432565,1237.568211) | move(2.990564,-1.194243,1.907261) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Studio/Nas")\r
\r
# Studio/Accessories\r
Accessories_Clay_01 = cyl(0.05452,0.1044,axis=z,segs=32) | move(2.709,0.431,1.2442) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Shadow_01 = cyl(0.04756,0.001392,axis=z,segs=32) | move(2.709,0.431,1.29698) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Clay_02 = torus(0.02784,0.00754,segs=32,rings=8) | rot(90,0,0) | move(2.76352,0.431,1.25116) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Blue_01 = box(0.22,0.32,0.049) | bevel(all,0.004,3) | rot(0,0,-5) | move(2.943,0.712,1.2165) | mat("Blue", color=(0.278431,0.411765,0.490196), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Page_01 = box(0.221,0.318,0.035) | bevel(all,0.002,3) | rot(0,0,-5) | move(2.943,0.712,1.2165) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Ochre_01 = box(0.231,0.278,0.039) | bevel(all,0.004,3) | rot(0,0,3) | move(2.941,0.705,1.2605) | mat("Ochre", color=(0.858824,0.564706,0.215686), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Page_02 = box(0.232,0.276,0.025) | bevel(all,0.002,3) | rot(0,0,3) | move(2.941,0.705,1.2605) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Teak_01 = cyl(0.078,0.202,axis=z,segs=32) | move(2.889,0.938,1.294) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Shadow_02 = cyl(0.071,0.004,axis=z,segs=32) | move(2.889,0.938,1.397) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Clay_03 = cyl(0.011,0.254237,axis=z,segs=10) | rot(0,10.946024,-165.582108) | move(2.866622,0.93399,1.379806) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Clay_04 = cyl(0.011,0.245603,axis=z,segs=10) | rot(0,20.238469,163.350664) | move(2.8493,0.952171,1.37022) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Clay_05 = cyl(0.011,0.249173,axis=z,segs=10) | rot(0,12.202154,64.56145) | move(2.901311,0.96378,1.376772) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Teak_02 = cyl(0.011,0.289843,axis=z,segs=10) | rot(0,8.061052,-66.621771) | move(2.898064,0.921346,1.398489) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Cream_01 = cyl(0.011,0.211902,axis=z,segs=10) | rot(0,11.455681,-42.879422) | move(2.90542,0.925681,1.35884) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Sun_01 = cyl(0.011,0.2946,axis=z,segs=10) | rot(0,13.659453,-99.179167) | move(2.884451,0.90566,1.398134) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Charcoal_01 = cyl(0.011,0.225378,axis=z,segs=10) | rot(0,3.571456,170.402896) | move(2.883078,0.94117,1.36747) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Teak_03 = cyl(0.011,0.246312,axis=z,segs=10) | rot(0,6.222418,138.351155) | move(2.880025,0.948871,1.37743) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Walnut_01 = cyl(0.126,0.055,axis=z,segs=32) | move(3.227,0.776,1.221) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Brass_01 = cyl(0.016,0.572329,axis=z,segs=10) | rot(0,8.528427,-124.438989) | move(3.204,0.741,1.518) | mat("Brass", color=(0.686275,0.454902,0.239216), metallic=0.64, roughness=0.34) | group("Studio/Accessories")\r
Accessories_Brass_02 = cyl(0.016,0.303257,axis=z,segs=10) | rot(0,63.77681,-158.433248) | move(3.0535,0.656,1.868) | mat("Brass", color=(0.686275,0.454902,0.239216), metallic=0.64, roughness=0.34) | group("Studio/Accessories")\r
Accessories_Ochre_02 = cone(0.143,0.062,0.162,segs=32) | rot(0,22,0) | move(2.897,0.606,1.869) | mat("Ochre", color=(0.858824,0.564706,0.215686), roughness=0.78) | group("Studio/Accessories")\r
Accessories_Glow_01 = sphere(1,segs=16,rings=10) | scale(0.107,0.107,0.032) | rot(0,22,0) | move(2.862,0.605,1.786) | mat("Glow", color=(1,0.894118,0.643137), emissive=(1,0.56,0.16)) | group("Studio/Accessories")\r
\r
# Studio/Clock\r
Clock_Walnut_01 = cyl(0.218,0.086,axis=x,segs=48) | move(3.366,0.524,2.202) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Studio/Clock")\r
Clock_Cream_01 = cyl(0.194,0.015,axis=x,segs=48) | move(3.319,0.524,2.202) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_01 = cyl(0.011,0.011,axis=x,segs=8) | move(3.308,0.689,2.202) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_02 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.666894,2.2845) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_03 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.6065,2.344894) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_04 = cyl(0.011,0.011,axis=x,segs=8) | move(3.308,0.524,2.367) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_05 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.4415,2.344894) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_06 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.381106,2.2845) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_07 = cyl(0.011,0.011,axis=x,segs=8) | move(3.308,0.359,2.202) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_08 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.381106,2.1195) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_09 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.4415,2.059106) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_10 = cyl(0.011,0.011,axis=x,segs=8) | move(3.308,0.524,2.037) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_11 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.6065,2.059106) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_12 = cyl(0.006,0.011,axis=x,segs=8) | move(3.308,0.666894,2.1195) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_13 = cyl(0.013,0.102176,axis=z,segs=10) | rot(0,40.236358,90) | move(3.302,0.557,2.241) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Ink_14 = cyl(0.009,0.145774,axis=z,segs=10) | rot(0,59.036243,-90) | move(3.301,0.4615,2.2395) | mat("Ink", color=(0.12549,0.223529,0.27451), roughness=0.78) | group("Studio/Clock")\r
Clock_Clay_01 = cyl(0.018,0.013,axis=x,segs=32) | move(3.29,0.524,2.202) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Studio/Clock")\r
\r
# Studio/StudioSeat\r
StudioSeat_Charcoal_01 = cyl(0.024,0.318251,axis=z,segs=10) | rot(0,103.075581,8.594367) | move(2.10726,-0.273837,0.517) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Wenge_01 = cyl(0.046,0.062,axis=x,segs=32) | rot(0,0,8.594367) | move(2.260519,-0.250674,0.447) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Charcoal_02 = cyl(0.024,0.318251,axis=z,segs=10) | rot(0,103.075581,80.594367) | move(1.979331,-0.144084,0.517) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Wenge_02 = cyl(0.046,0.062,axis=x,segs=32) | rot(0,0,80.594367) | move(2.004661,0.008832,0.447) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Charcoal_03 = cyl(0.024,0.318251,axis=z,segs=10) | rot(0,103.075581,152.594367) | move(1.816396,-0.225656,0.517) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Wenge_03 = cyl(0.046,0.062,axis=x,segs=32) | rot(0,0,152.594367) | move(1.678791,-0.154311,0.447) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Charcoal_04 = cyl(0.024,0.318251,axis=z,segs=10) | rot(0,103.075581,-135.405633) | move(1.843625,-0.405823,0.517) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Wenge_04 = cyl(0.046,0.062,axis=x,segs=32) | rot(0,0,224.594367) | move(1.733251,-0.514646,0.447) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Charcoal_05 = cyl(0.024,0.318251,axis=z,segs=10) | rot(0,103.075581,-63.405633) | move(2.023389,-0.435601,0.517) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Wenge_05 = cyl(0.046,0.062,axis=x,segs=32) | rot(0,0,296.594367) | move(2.092778,-0.574201,0.447) | mat("Wenge", color=(0.203922,0.164706,0.14902), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Black_01 = cyl(0.048,0.294,axis=z,segs=32) | move(1.954,-0.297,0.663) | mat("Black", color=(0.145098,0.160784,0.188235), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Walnut_01 = box(0.511,0.544,0.076) | bevel(vertical,0.035,3) | move(1.954,-0.297,0.805) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Velvet_01 = box(0.546,0.57,0.131) | bevel(all,0.058,3) | move(1.954,-0.297,0.892) | mat("Velvet", color=(0.215686,0.407843,0.396078), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Teak_01 = cyl(0.024,0.558113,axis=z,segs=10) | rot(0,13.363964,180) | move(1.6835,-0.493,1.0715) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Charcoal_06 = cyl(0.022,0.282144,axis=z,segs=10) | rot(0,8.56089,-90) | move(1.914,-0.581,0.9605) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Oak_01 = box(0.339,0.062,0.044) | bevel(all,0.014,3) | move(1.938,-0.602,1.111) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Teak_02 = cyl(0.024,0.558113,axis=z,segs=10) | rot(0,13.363964,180) | move(1.6835,-0.101,1.0715) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Charcoal_07 = cyl(0.022,0.282144,axis=z,segs=10) | rot(0,8.56089,90) | move(1.914,-0.013,0.9605) | mat("Charcoal", color=(0.223529,0.262745,0.290196), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Oak_02 = box(0.339,0.062,0.044) | bevel(all,0.014,3) | move(1.938,0.008,1.111) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Teak_03 = box(0.061,0.548,0.441) | bevel(all,0.027,3) | rot(0,-13,0) | move(1.623,-0.297,1.328) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Studio/StudioSeat")\r
StudioSeat_Fabric_01 = box(0.126,0.557,0.423) | bevel(all,0.055,3) | rot(0,-13,0) | move(1.697,-0.297,1.327) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Studio/StudioSeat")\r
\r
# Entry/Bench\r
Bench_Walnut_01 = box(2.123,0.461,0.082) | bevel(all,0.014,3) | move(-1.785,-1.586,0.693) | mat("Walnut", color=(0.501961,0.294118,0.184314), roughness=0.78) | group("Entry/Bench")\r
Bench_Honey_01 = box(2.147,0.484,0.049) | bevel(all,0.01,3) | move(-1.785,-1.586,0.733) | mat("Honey", color=(0.835294,0.635294,0.423529), roughness=0.78) | group("Entry/Bench")\r
Bench_Teak_01 = box(0.068,0.057,0.276) | bevel(all,0.008,3) | move(-2.719,-1.752,0.54) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Bench")\r
Bench_Teak_02 = box(0.068,0.057,0.276) | bevel(all,0.008,3) | move(-2.719,-1.42,0.54) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Bench")\r
Bench_Teak_03 = box(0.068,0.057,0.276) | bevel(all,0.008,3) | move(-0.851,-1.752,0.54) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Bench")\r
Bench_Teak_04 = box(0.068,0.057,0.276) | bevel(all,0.008,3) | move(-0.851,-1.42,0.54) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Bench")\r
Bench_Oak_01 = box(1.838,0.068,0.035) | bevel(all,0.004,3) | move(-1.785,-1.766,0.494) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Entry/Bench")\r
Bench_Oak_02 = box(1.838,0.068,0.035) | bevel(all,0.004,3) | move(-1.785,-1.676,0.494) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Entry/Bench")\r
Bench_Oak_03 = box(1.838,0.068,0.035) | bevel(all,0.004,3) | move(-1.785,-1.586,0.494) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Entry/Bench")\r
Bench_Oak_04 = box(1.838,0.068,0.035) | bevel(all,0.004,3) | move(-1.785,-1.496,0.494) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Entry/Bench")\r
Bench_Oak_05 = box(1.838,0.068,0.035) | bevel(all,0.004,3) | move(-1.785,-1.406,0.494) | mat("Oak", color=(0.737255,0.52549,0.337255), roughness=0.78) | group("Entry/Bench")\r
Bench_Fabric_01 = box(1.398,0.439,0.105) | bevel(all,0.045,3) | move(-2.09,-1.586,0.804) | mat("Fabric", color=(0.380392,0.529412,0.486275), roughness=0.78) | group("Entry/Bench")\r
Bench_Sage_01 = box(0.013,0.388,0.002) | move(-2.665,-1.586,0.856) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Entry/Bench")\r
Bench_Sage_02 = box(0.013,0.388,0.002) | move(-2.635,-1.586,0.856) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Entry/Bench")\r
Bench_Sage_03 = box(0.013,0.388,0.002) | move(-2.605,-1.586,0.856) | mat("Sage", color=(0.376471,0.513725,0.470588), roughness=0.78) | group("Entry/Bench")\r
Bench_Pine_01 = box(0.387,0.259,0.054) | bevel(all,0.004,3) | rot(0,0,6) | move(-1.066,-1.586,0.786) | mat("Pine", color=(0.094118,0.266667,0.286275), roughness=0.78) | group("Entry/Bench")\r
Bench_Page_01 = box(0.388,0.257,0.04) | bevel(all,0.002,3) | rot(0,0,6) | move(-1.066,-1.586,0.786) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Entry/Bench")\r
Bench_Cream_01 = box(0.353,0.234,0.049) | bevel(all,0.004,3) | rot(0,0,-5) | move(-1.053,-1.586,0.8375) | mat("Cream", color=(1,0.980392,0.901961), roughness=0.78) | group("Entry/Bench")\r
Bench_Page_02 = box(0.354,0.232,0.035) | bevel(all,0.002,3) | rot(0,0,-5) | move(-1.053,-1.586,0.8375) | mat("Page", color=(0.941176,0.85098,0.67451), roughness=0.78) | group("Entry/Bench")\r
Bench_Clay_01 = revolve([(0,0),(0.04473,0),(0.0639,0.05538),(0.06816,0.1065),(0.05751,0.14484),(0.02769,0.17253),(0.02769,0.213),(0.022791,0.213),(0.022791,0.169335),(0,0.16827)],segs=32) | move(-0.962,-1.606,0.863) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Entry/Bench")\r
Bench_Leaf_01 = cyl(0.004,0.185779,axis=z,segs=10) | rot(0,9.923396,38.659808) | move(-0.9505,-1.596,1.1525) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Entry/Bench")\r
Bench_Sun_01 = sphere(1,segs=16,rings=10) | scale(0.042,0.044,0.043) | move(-0.938,-1.586,1.244) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Entry/Bench")\r
Bench_Leaf_02 = cyl(0.004,0.225788,axis=z,segs=10) | rot(0,10.509295,150.945396) | move(-0.981,-1.596,1.172) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Entry/Bench")\r
Bench_Blush_01 = sphere(1,segs=16,rings=10) | scale(0.042,0.044,0.043) | move(-0.999,-1.586,1.283) | mat("Blush", color=(0.94902,0.666667,0.486275), roughness=0.78) | group("Entry/Bench")\r
Bench_Leaf_03 = cyl(0.004,0.279159,axis=z,segs=10) | rot(0,20.780007,168.349701) | move(-1.0115,-1.596,1.1915) | mat("Leaf", color=(0.321569,0.505882,0.317647), roughness=0.78) | group("Entry/Bench")\r
Bench_Sun_02 = sphere(1,segs=16,rings=10) | scale(0.042,0.044,0.043) | move(-1.06,-1.586,1.322) | mat("Sun", color=(0.94902,0.678431,0.301961), roughness=0.78) | group("Entry/Bench")\r
\r
# Entry/Threshold\r
Threshold_Weave_01 = box(1.225,0.55,0.023) | bevel(vertical,0.096,3) | move(1.841,-1.611,0.412) | mat("Weave", color=(0.682353,0.47451,0.333333), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Flax_01 = box(1.164,0.491,0.006) | bevel(vertical,0.076,3) | move(1.841,-1.611,0.424) | mat("Flax", color=(0.839216,0.686275,0.505882), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Teak_01 = box(0.019,0.445,0.002) | move(1.422,-1.611,0.428) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Teak_02 = box(0.019,0.445,0.002) | move(1.374,-1.611,0.428) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Teak_03 = box(0.019,0.445,0.002) | move(1.326,-1.611,0.428) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Teak_04 = box(0.019,0.445,0.002) | move(2.26,-1.611,0.428) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Teak_05 = box(0.019,0.445,0.002) | move(2.308,-1.611,0.428) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Teak_06 = box(0.019,0.445,0.002) | move(2.356,-1.611,0.428) | mat("Teak", color=(0.635294,0.376471,0.215686), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Shadow_01 = box(0.129,0.309,0.032) | bevel(vertical,0.063,3) | move(0.755,-1.528,0.417) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Oat_01 = box(0.128,0.305,0.014) | bevel(vertical,0.061,3) | move(0.755,-1.528,0.438) | mat("Oat", color=(0.839216,0.713725,0.572549), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Clay_01 = sphere(1,segs=16,rings=10) | scale(0.072,0.103,0.056) | move(0.755,-1.47,0.456) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Ivory_01 = box(0.124,0.014,0.017) | move(0.755,-1.516,0.489) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Shadow_02 = box(0.129,0.309,0.032) | bevel(vertical,0.063,3) | move(0.925,-1.528,0.417) | mat("Shadow", color=(0.294118,0.188235,0.145098), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Oat_02 = box(0.128,0.305,0.014) | bevel(vertical,0.061,3) | move(0.925,-1.528,0.438) | mat("Oat", color=(0.839216,0.713725,0.572549), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Clay_02 = sphere(1,segs=16,rings=10) | scale(0.072,0.103,0.056) | move(0.925,-1.47,0.456) | mat("Clay", color=(0.776471,0.396078,0.266667), roughness=0.78) | group("Entry/Threshold")\r
Threshold_Ivory_02 = box(0.124,0.014,0.017) | move(0.925,-1.516,0.489) | mat("Ivory", color=(1,0.917647,0.764706), roughness=0.78) | group("Entry/Threshold")\r
`;export{o as default};
