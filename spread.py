"""Calculate full-bleed dimensions for a left-to-right picture book."""
import argparse
from decimal import Decimal, ROUND_CEILING

def spread(width, height, ppi=300):
    w, h = Decimal(str(width)), Decimal(str(height))
    if not all(v.is_finite() and Decimal('0.1') <= v <= 100 for v in (w, h)):
        raise ValueError("Pass trim dimensions between 0.1 and 100 inches")
    if type(ppi) is not int or not 1 <= ppi <= 9600:
        raise ValueError("Pass an integer ppi between 1 and 9600")
    page = (w + Decimal('.125'), h + Decimal('.25'))
    both = (page[0]*2, page[1])
    def px(size):
        return tuple(int((v*ppi).to_integral_value(rounding=ROUND_CEILING)) for v in size)
    return {'page_in': page, 'spread_in': both, 'page_px': px(page), 'spread_px': px(both)}

if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('width', help='one finished page in inches')
    cli.add_argument('height', help='one finished page in inches')
    cli.add_argument('--ppi', default=300, type=int)
    args = cli.parse_args()
    try:
        for label, (w,h) in spread(**vars(args)).items():
            print(f'{label:10s} {w} x {h}')
    except ArithmeticError:
        cli.error('Use numeric trim dimensions in inches.')
    except ValueError as err:
        cli.error(str(err))
