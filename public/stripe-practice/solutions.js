
const reference = document.getElementById('reference-solution');
if (reference) {
    const note = document.getElementById('reference-note');
    for (const button of reference.querySelectorAll('.reference-step')) {
        button.addEventListener('click', () => {
            for (const other of reference.querySelectorAll('.reference-step')) {
                other.setAttribute('aria-pressed', String(other === button));
            }
            for (const line of reference.querySelectorAll('.code-line')) {
                const number = Number(line.dataset.line);
                line.classList.toggle('focus-line', number >= Number(button.dataset.start)
                        && number <= Number(button.dataset.end));
            }
            note.textContent = button.dataset.note;
        });
    }
    document.getElementById('copy-solution').addEventListener('click', async () => {
        const status = document.getElementById('copy-result');
        try {
            await navigator.clipboard.writeText(document.getElementById('solution-code').textContent);
            status.textContent = '完整 Java 代码已复制。';
        } catch {
            status.textContent = '浏览器未允许复制，请直接选中上方代码复制。';
        }
    });
}
