import frappe

@frappe.whitelist()
def get_transaction_code_route(code):
    """Get route for transaction code"""
    if not code:
        return None
    
    code = code.strip().upper()
    
    # Query Transaction Code DocType
    route = frappe.db.get_value('Transaction Code', 
        {'code': code}, 
        'route'
    )
    
    if route:
        return {'route': route, 'code': code}
    
    return None
