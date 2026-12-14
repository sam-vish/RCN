import os, sys, json
from PIL import Image
H = os.environ.get("HARVEST", "harvest")
OUT = sys.argv[1]
MO, MG, ARR, DAL, ZS, ATL, ATL7, HOU, MN, ORL = "drvhBy1HJ_0","6oPvp1lwH08","oT_WZRgsQSc","8W72U_ekCTk","zSt3ScVJOHE","TeNkixvhmuQ","6QkEo9OeuWQ","EBdDU4wyl4s","BfkABjw7qWs","PDMLddirEY0"
# (key, video, index, x0, y0, w, h, alt)
S = [
 ("mo-preacher", MO, 2, 320,170,1600,900, "A minister preaching at Marching Orders 2026"),
 ("mo-keys", MO, 3, 320,170,1600,900, "Keys during worship at Marching Orders 2026"),
 ("mo-choir-wide", MO, 5, 160,170,1600,900, "The choir and congregation at Marching Orders 2026"),
 ("mo-choir-lights", MO, 6, 160,170,1600,900, "The choir ministering at Marching Orders 2026"),
 ("mo-window", MO, 7, 320,170,1600,900, "Preaching in the ballroom at Marching Orders 2026"),
 ("mo-ballroom-wide", MO, 9, 160,170,1600,900, "The full ballroom at Marching Orders 2026"),
 ("mo-sax", MO, 10, 320,170,1600,900, "Saxophone in the band at Marching Orders 2026"),
 ("mo-closeup", MO, 12, 320,170,1600,900, "Preaching at Marching Orders 2026"),
 ("mo-praying", "PlWK_fTpLvA", 1, 300,170,1600,900, "A woman praying at Marching Orders 2026"),
 ("mo-hands", "PlWK_fTpLvA", 4, 160,170,1600,900, "Hands raised in prayer at Marching Orders 2026"),
 ("mo-bible", "PlWK_fTpLvA", 8, 320,170,1600,900, "A minister with an open Bible at Marching Orders 2026"),
 ("mo-ministry", "PlWK_fTpLvA", 12, 160,170,1600,900, "Prayer ministry among the congregation at Marching Orders 2026"),
 ("mo-standing", "PlWK_fTpLvA", 13, 160,170,1600,900, "The congregation standing at Marching Orders 2026"),
 ("mo-worship-hall", "pP-Yt4wUqOw", 1, 160,170,1600,900, "Worship in the ballroom at Marching Orders 2026"),
 ("mo-singers", "pP-Yt4wUqOw", 3, 320,170,1600,900, "Singers ministering at Marching Orders 2026"),
 ("mo-drums", "pP-Yt4wUqOw", 6, 320,170,1600,900, "The drummer at Marching Orders 2026"),
 ("mo-pointing", "pP-Yt4wUqOw", 9, 320,170,1600,900, "Preaching at Marching Orders 2026"),
 ("mo-among", "pP-Yt4wUqOw", 12, 160,170,1600,900, "Ministers among the people at Marching Orders 2026"),
 ("mg-stage", MG, 0, 0,120,1600,900, "Apostle Arome Osayi at the RCN North America Meet and Greet"),
 ("mg-preach", MG, 9, 60,120,1600,900, "Apostle Arome Osayi ministering at the RCN North America Meet and Greet"),
 ("mg-band", MG, 11, 0,120,1600,900, "Apostle Arome Osayi with the band at the RCN North America Meet and Greet"),
 ("mg-prayer", MG, 13, 0,120,1600,900, "Prayer ministry at the RCN North America Meet and Greet"),
 ("arr-welcome", ARR, 3, 160,90,1600,900, "Apostle Arome Osayi and Rev. Dinna Osayi welcomed on arrival in the USA"),
 ("arr-hug", ARR, 1, 160,90,1600,900, "A welcome hug at the airport as the Apostle arrives in the USA"),
 ("arr-flags", ARR, 6, 160,90,1600,900, "Apostle Arome Osayi and Rev. Dinna Osayi with flags and flowers on arrival in the USA"),
 ("dal-prayer", DAL, 11, 320,150,1600,900, "Prayer at the RCN Dallas Spiritual Capital Conference"),
 ("dal-altar", DAL, 13, 320,150,1600,900, "Ministry at the altar, RCN Dallas Spiritual Capital Conference"),
 ("dal-hall", ZS, 12, 160,90,1600,900, "The auditorium at the RCN Dallas Spiritual Capital Conference"),
 ("dal-preach", ZS, 2, 160,90,1600,900, "Preaching at the RCN Dallas Spiritual Capital Conference"),
 ("atl-worship", ATL, 2, 250,120,1024,576, "Worship at RCN Atlanta"),
 ("atl-hands", ATL, 7, 250,120,1024,576, "Hands raised at RCN Atlanta"),
 ("atl-congregation", ATL, 12, 250,120,1024,576, "The congregation at RCN Atlanta"),
 ("atl-welcome", ATL, 13, 250,120,1024,576, "A warm welcome at RCN Atlanta"),
 ("atl-guitar", ATL7, 8, 160,90,1600,900, "The worship team at RCN Atlanta's 7 Hours Worship"),
 ("hou-listen", HOU, 3, 400,0,1520,855, "Listening to the Word at RCN Houston"),
 ("hou-clap", HOU, 7, 400,0,1520,855, "Worship at RCN Houston"),
 ("hou-singer", HOU, 8, 400,0,1520,855, "A worship leader at RCN Houston"),
 ("hou-congregation", HOU, 12, 400,0,1520,855, "The congregation at RCN Houston"),
 ("hou-skyline", HOU, 13, 400,0,1520,855, "Houston, Texas, home of RCN Houston"),
 ("hou-praying", "AtNn1WjrREU", 5, 400,0,1520,855, "Young people praying at RCN Houston"),
 ("hou-laying-hands", "AtNn1WjrREU", 6, 400,0,1520,855, "Prayer ministry at RCN Houston"),
 ("hou-choir", "AtNn1WjrREU", 7, 400,0,1520,855, "Singers in worship at RCN Houston"),
 ("hou-crowd", "AtNn1WjrREU", 13, 400,0,1520,855, "The congregation at RCN Houston"),
 ("mn-worship", MN, 3, 320,170,1600,900, "Worship at RCN Minnesota"),
 ("mn-teaching", MN, 7, 320,170,1600,900, "Teaching the Word at RCN Minnesota"),
 ("chadash-worship", "i5ct6r-Vd3g", 3, 440,170,1480,832, "The worship team at the Chadash Midwest Experience"),
 ("chadash-teaching", "i5ct6r-Vd3g", 6, 440,170,1480,832, "Apostle Arome Osayi teaching at the Chadash Midwest Experience"),
 ("orl-worship", ORL, 0, 258,290,1404,790, "Worship at RCN Orlando"),
 ("orl-stage", ORL, 2, 160,90,1600,900, "The worship team at RCN Orlando"),
]
meta = []
for key, vid, idx, x, y, w, h, alt in S:
    files = sorted(os.listdir(os.path.join(H, vid)))
    im = Image.open(os.path.join(H, vid, files[idx])).convert("RGB")
    im.crop((x, y, x + w, y + h)).save(os.path.join(OUT, f"{key}.jpg"), quality=80, optimize=True, progressive=True)
    meta.append((key, alt, w, h))
print(json.dumps(meta))
