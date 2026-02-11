// Transaction Code Handler - ONLY WORKING SHORTCUTS
frappe.provide('frappe.tcode');
$(document).ready(function() {
    console.log('TCode: Loading...');
    
    function goToNewItem() {
        frappe.show_alert('MM01: Creating New Item', 2);
        frappe.set_route('Form', 'Item', 'new-item-1');
    }
    
    function goToNewSalesOrder() {
        frappe.show_alert('VA01: Creating New Sales Order', 2);
        frappe.set_route('Form', 'Sales Order', 'new-sales-order-1');
    }
    
    function goToNewPurchaseOrder() {
        frappe.show_alert('ME21N: Creating New Purchase Order', 2);
        frappe.set_route('Form', 'Purchase Order', 'new-purchase-order-1');
    }
    
    function goToNewCustomer() {
        frappe.show_alert('XD01: Creating New Customer', 2);
        frappe.set_route('Form', 'Customer', 'new-customer-1');
    }
    
    function goToNewSupplier() {
        frappe.show_alert('MK01: Creating New Supplier', 2);
        frappe.set_route('Form', 'Supplier', 'new-supplier-1');
    }
    
    function goToNewJournalEntry() {
        frappe.show_alert('FB50: Creating New Journal Entry', 2);
        frappe.set_route('Form', 'Journal Entry', 'new-journal-entry-1');
    }
    
    // Keyboard shortcuts - WORKING KEYS
    $(document).on('keydown', function(e) {
        
        // Only process Ctrl key combinations
        if (!e.ctrlKey) return;
        
        // Prevent default for all our shortcuts
        let handled = false;
        
        switch(e.key.toLowerCase()) {
            case 'm': // Ctrl+M - Item
                goToNewItem();
                handled = true;
                break;
                
            case 'i': // Ctrl+I - Sales Order (I for Invoice/Order)
                goToNewSalesOrder();
                handled = true;
                break;
                
            case 'b': // Ctrl+B - Purchase Order (B for Buy)
                goToNewPurchaseOrder();
                handled = true;
                break;
                
            case 'l': // Ctrl+L - Customer (L for cLient)
                goToNewCustomer();
                handled = true;
                break;
                
            case 'e': // Ctrl+E - Supplier (E for vEndor)
                goToNewSupplier();
                handled = true;
                break;
                
            case 'y': // Ctrl+Y - Journal Entry
                goToNewJournalEntry();
                handled = true;
                break;
        }
        
        if (handled) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });
    
    // Type T-Code
    $(document).on('keypress', 'input', function(e) {
        if (e.which === 13) {
            let val = $(this).val();
            if (val) {
                let code = val.trim().toUpperCase();
                
                if (code === 'MM01') {
                    $(this).val('');
                    goToNewItem();
                    e.preventDefault();
                } else if (code === 'VA01') {
                    $(this).val('');
                    goToNewSalesOrder();
                    e.preventDefault();
                } else if (code === 'ME21N') {
                    $(this).val('');
                    goToNewPurchaseOrder();
                    e.preventDefault();
                } else if (code === 'XD01') {
                    $(this).val('');
                    goToNewCustomer();
                    e.preventDefault();
                } else if (code === 'MK01') {
                    $(this).val('');
                    goToNewSupplier();
                    e.preventDefault();
                } else if (code === 'FB50') {
                    $(this).val('');
                    goToNewJournalEntry();
                    e.preventDefault();
                }
            }
        }
    });
    
    console.log('✅ T-Codes Active!');
    console.log('📋 Shortcuts:');
    console.log('   Ctrl+M = MM01 (Item)');
    console.log('   Ctrl+I = VA01 (Sales Order)');
    console.log('   Ctrl+B = ME21N (Purchase Order)');
    console.log('   Ctrl+L = XD01 (Customer)');
    console.log('   Ctrl+E = MK01 (Supplier)');
    console.log('   Ctrl+Y = FB50 (Journal Entry)');
    console.log('💡 Or type T-Code + Enter');
});
