"""يولّد التعليق الصوتي وتوقيت المشاهد. التشغيل:
python scripts/generate_voice.py <مجلد نموذج Supertonic 3> [رقم الصوت]"""
import json, re, subprocess, sys
import numpy as np, sherpa_onnx, soundfile as sf

M = sys.argv[1]; SID = int(sys.argv[2]) if len(sys.argv) > 2 else 0
m = lambda f: f"{M}/{f}"
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(
        duration_predictor=m("duration_predictor.int8.onnx"), text_encoder=m("text_encoder.int8.onnx"),
        vector_estimator=m("vector_estimator.int8.onnx"), vocoder=m("vocoder.int8.onnx"),
        tts_json=m("tts.json"), unicode_indexer=m("unicode_indexer.bin"), voice_style=m("voice.bin")),
    num_threads=4)))
rate = tts.sample_rate
gap = lambda s: np.zeros(int(rate * s), dtype="float32")

def say(text):
    """ينطق كل جزء بلغته حتى تطلع الكلمات الإنجليزية بنطق إنجليزي."""
    out = []
    for part in re.findall(r"[A-Za-z][A-Za-z0-9 '’,.!?…()–-]*|[^A-Za-z]+", text):
        if not re.search(r"\w", part): continue
        c = sherpa_onnx.GenerationConfig(); c.sid = SID; c.num_steps = 8; c.speed = 0.95
        c.extra = {"lang": "en" if re.match(r"[A-Za-z]", part) else "ar"}
        out += [np.array(tts.generate(part.strip(), c).samples, dtype="float32"), gap(0.15)]
    return np.concatenate(out)

cues = {}
for l in json.load(open("scripts/lessons.json", encoding="utf8")):
    scenes = [[f"درسنا اليوم: {l['title']}."]]
    for w in l["words"][:4]:
        en = w["en"].split()[0] if l["id"] == 1 else w["en"]
        ar = "" if l["id"] == 1 else f"معناها: {w['ar']}."
        scenes.append([f"{en}.", ar, f"{en}."])
    scenes.append(["الحين دورك.", l["practice"]])
    audio, starts, t = [], [], 0
    for scene in scenes:
        clip = np.concatenate([say(x) for x in scene if x] + [gap(0.6)])
        starts.append(round(t / rate, 2)); t += len(clip); audio.append(clip)
    sf.write("/tmp/v.wav", np.concatenate(audio), rate)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/v.wav", "-b:a", "64k",
                    f"public/audio/lesson-{l['id']}.mp3"], check=True)
    cues[l["id"]] = starts
    print(l["id"], round(t / rate, 1), "s")
json.dump(cues, open("src/cues.json", "w"))
