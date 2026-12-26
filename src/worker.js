self.window = self; importScripts('three.min.js', 'kynd.js');
onmessage = (e) => { const d = e.data; try { const r = self.KYND.withKit(() => self.KYND.bakeBody(d.look, d.stage, d.full)); postMessage({ id: d.id, data: r.data }, r.transfer); } catch (x) { postMessage({ id: d.id, err: String(x && x.message || x) }); } };
