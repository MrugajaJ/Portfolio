import requests
from bs4 import BeautifulSoup

def print_doc_grid(url):
    try:
        response = requests.get(url)
        soup = BeautifulSoup(response.text, 'html.parser')
        table = soup.find('table')
        if not table:
            print("Error in finding table")
            return
        rows = table.find_all('tr')
        # Handle headers (th or td)
        header_cells = [cell.get_text(strip=True).lower() 
                        for cell in rows[0].find_all(['td', 'th'])]
        try:
            x_idx = next(i for i, h in enumerate(header_cells) if 'x' in h)
            y_idx = next(i for i, h in enumerate(header_cells) if 'y' in h)
            char_idx = next(i for i, h in enumerate(header_cells) if 'char' in h)
        except StopIteration:
            print("Error: table header missing X, Y, or Character")
            return
        coords = []
        for row in rows[1:]:
            cells = row.find_all('td')
            if len(cells) < 3:
                continue
            x = int(cells[x_idx].get_text(strip=True))
            y = int(cells[y_idx].get_text(strip=True))
            char = cells[char_idx].get_text(strip=True)
            coords.append((x, y, char))
        if not coords:
            return
        max_x = max(c[0] for c in coords)
        max_y = max(c[1] for c in coords)
        grid = [[' ' for _ in range(max_x + 1)] for _ in range(max_y + 1)]
        for x, y, char in coords:
            grid[y][x] = char
        # Print top to bottom
        for r in range(max_y, -1, -1):
            print("".join(grid[r]))
    except Exception as e:
        print(f"An error occurred: {e}")
        

url = "https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub"
print_doc_grid(url)