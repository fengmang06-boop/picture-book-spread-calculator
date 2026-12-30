import unittest
from spread import spread

class Sizes(unittest.TestCase):
    def test_square(self):
        self.assertEqual(spread(8.5,8.5)['spread_px'], (5175,2625))
        self.assertEqual(spread(8.5,8.5)['page_px'], (2588,2625))
    def test_letter(self):
        self.assertEqual(spread(8.5,11)['spread_px'],(5175,3375))
    def test_custom(self):
        self.assertEqual(spread('6','9',600)['page_px'],(3675,5550))
    def test_bad(self):
        for bad in ('-1','0','NaN','Infinity'):
            with self.assertRaises(ValueError):
                spread(bad,8.5)
if __name__ == '__main__':
    unittest.main()
