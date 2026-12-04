import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///mnt/user-data/outputs/Deutsch%20Linie%20A2-B1.html')
        await pg.screenshot(path='shots/home.png')
        ids=await pg.evaluate('SS.map(s=>s.id)')
        for sid in ids:
            await pg.evaluate(f"location.hash='{sid}'")
            await pg.wait_for_timeout(60)
            for t in ['v','g','h','w','d','q','s']:
                await pg.click(f'#steps button[data-k="{t}"]')
                await pg.wait_for_timeout(20)
                if t=='d':
                    for m in ['gap','role']:
                        await pg.click(f'[data-a=sub][data-k="{m}"]')
                if t=='q':
                    for m in ['q1','q2','q3']:
                        await pg.click(f'[data-a=sub][data-k="{m}"]')
                        for i in range(12):
                            o=await pg.query_selector('[data-a=qopt]')
                            if not o: break
                            await o.click(); await pg.click('[data-a=qnext]')
                if t=='s':
                    for m in ['mem','art','scr','bau','hoer']:
                        await pg.click(f'[data-a=sub][data-k="{m}"]')
                if t=='v':
                    await pg.click('[data-a=sub][data-k="fc"]')
                    await pg.click('[data-a=fcflip]'); await pg.click('[data-a=fcyes]')
        if len(sys.argv)>1:
            sid=sys.argv[1]
            await pg.evaluate(f"location.hash='{sid}'");await pg.wait_for_timeout(100)
            for t in ['v','g','h','w','d','q','s']:
                await pg.click(f'#steps button[data-k="{t}"]');await pg.wait_for_timeout(50)
                await pg.screenshot(path=f'shots/{t}.png',full_page=True)
            await pg.set_viewport_size({'width':390,'height':844})
            await pg.evaluate("location.hash=''");await pg.wait_for_timeout(100)
            await pg.screenshot(path='shots/mobile_home.png',full_page=False)
            await pg.evaluate("location.hash='wortschatz'");await pg.wait_for_timeout(100)
            await pg.screenshot(path='shots/bank.png')
        print('sessions',len(ids),'errors',errs[:10])
        await b.close()
asyncio.run(main())
