from urllib.request import urlopen, Request
from bs4 import BeautifulSoup

def get_text_content_from_url(url: str) -> str:
    req = Request(
        url,
        headers={"User-Agent": "Mozilla/5.0"}
    )
    html = urlopen(req).read().decode("utf-8")
    soup = BeautifulSoup(html, features="html.parser")

    for script in soup(["script", "style"]):
        script.extract()    # rip it out

    # get text
    text = soup.get_text()

    # break into lines and remove leading and trailing space on each
    lines = (line.strip() for line in text.splitlines())
    # break multi-headlines into a line each
    chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
    text = '\n'.join(chunk for chunk in chunks if chunk)

    return text