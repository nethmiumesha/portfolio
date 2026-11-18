"""
Vercel Serverless Entrypoint for Nethmi Umesha Portfolio
"""
import os
import sys

# Ensure parent directory is in sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app import PortfolioHandler

# Vercel looks for 'handler'
handler = PortfolioHandler
