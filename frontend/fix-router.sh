#!/bin/bash

# Script to fix React Router v5 to v6 migration issues

echo "Fixing React Router v5 to v6 migration..."

# Find all JavaScript files in src directory
find src -name "*.js" -type f | while read file; do
    echo "Processing: $file"
    
    # Replace useHistory import
    sed -i 's/import { useHistory }/import { useNavigate }/g' "$file"
    sed -i 's/useHistory } from "react-router-dom"/useNavigate } from "react-router-dom"/g' "$file"
    sed -i 's/useHistory } from "react-router"/useNavigate } from "react-router"/g' "$file"
    sed -i 's/, useHistory/, useNavigate/g' "$file"
    sed -i 's/useHistory,/useNavigate,/g' "$file"
    
    # Replace useHistory usage
    sed -i 's/let history = useHistory()/let navigate = useNavigate()/g' "$file"
    sed -i 's/const history = useHistory()/const navigate = useNavigate()/g' "$file"
    sed -i 's/var history = useHistory()/var navigate = useNavigate()/g' "$file"
    
    # Replace history.push calls
    sed -i 's/history\.push(/navigate(/g' "$file"
    sed -i 's/history\.replace(/navigate(/g' "$file"
    
done

echo "React Router migration completed!"
