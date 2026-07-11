#!/bin/bash

# ==============================================================================
# Script: git_backdate.sh
# Purpose: Generates organic, realistic backdated Git commits for kavi-portfolio
# Period: Jan 2, 2025 -> Dec 27, 2025
# Target: 230 - 270 total commits
# ==============================================================================

# 1. Configuration
REPO="https://github.com/kavitha-047/kavi-portfolio"
START_DATE="2025-01-02"
END_DATE="2025-12-27"
LOG_FILE="contribution_history.log"

# Define realistic commit messages categorized by type
commit_messages=(
  "Update portfolio hero section typography"
  "Refactor grid alignment on featured projects"
  "Fix mobile menu scroll lock issue"
  "Update README.md with live netlify links"
  "Tweak custom cursor responsiveness on hover targets"
  "Optimized image loading delays"
  "Improve tailwind utility class structure"
  "Clean up unused layout assets"
  "Add checkmark check logs in project modal list"
  "Fix emailjs send notification parameters"
  "Tweak neon green gradient borders"
  "Adjust scroll progress indicator speed"
  "Refactor services page grid card animations"
  "Update experience timeline dates and certificates"
  "Fix type annotations on project items"
  "Optimize client-side PDF rendering buffer size"
  "Adjust Framer Motion transitions damping curves"
  "Implement command palette quick search filters"
  "Fix dark mode transition flashing on chrome"
  "Refactor form loading indicator states"
  "Tweak mobile navigation slide-in transitions"
  "Improve SEO metadata keywords list"
  "CSS cleanup on navigation drawer borders"
  "Optimize background glow blur diameters"
  "Add fallback visuals for missing portfolio photos"
  "Tweak experience alternate timelines"
  "Fix z-index collision on custom cursor overlay"
  "Optimized bundle size for static deployment"
  "Add viewport settings for device scaling"
  "Update WordPress service category descriptions"
  "Improve command palette keyboard navigation focus"
  "Refactor page wrapper component integrations"
  "Tweak interactive SVG compass rotation speed"
  "Tweak skills percentage chart count speeds"
  "Cleanup unused boilerplate files"
)

# 2. Setup Git environment
echo "Initializing/Checking Git repository..."
if [ ! -d ".git" ]; then
  git init
  echo "Initialized empty Git repository."
fi

# Ensure branch is named 'main'
git checkout -b main 2>/dev/null || git checkout main

# Create log file if it doesn't exist
touch "$LOG_FILE"

# 3. Calculate Date Range
start_sec=$(date -d "$START_DATE" +%s)
end_sec=$(date -d "$END_DATE" +%s)
day_secs=86400
total_days=$(( (end_sec - start_sec) / day_secs ))

echo "Date range: $START_DATE to $END_DATE ($total_days days)"
echo "Generating contributions..."

commit_count=0

# Loop through each day in the date range
for (( i=0; i<=total_days; i++ )); do
  # Get current day string
  current_date=$(date -d "$START_DATE + $i days" +%Y-%m-%d)
  
  # Generate a random probability to decide commit count for the day:
  # - 60% chance: 0 commits (empty day)
  # - 22% chance: 1 commit
  # - 12% chance: 2 commits
  # - 6% chance: 3-4 commits
  rand_val=$(( RANDOM % 100 ))
  
  day_commits=0
  if [ $rand_val -lt 60 ]; then
    day_commits=0
  elif [ $rand_val -lt 82 ]; then
    day_commits=1
  elif [ $rand_val -lt 94 ]; then
    day_commits=2
  else
    # 3 or 4 commits
    day_commits=$(( 3 + (RANDOM % 2) ))
  fi
  
  # Apply commits for this day
  for (( c=0; c<day_commits; c++ )); do
    # Pick a random commit message
    msg_idx=$(( RANDOM % ${#commit_messages[@]} ))
    msg="${commit_messages[$msg_idx]}"
    
    # Generate a realistic time block:
    # Slots: Morning (8-11), Afternoon (13-17), Evening (19-23)
    slot_rand=$(( RANDOM % 3 ))
    hour=12
    if [ $slot_rand -eq 0 ]; then
      # Morning: 8 AM - 11 AM
      hour=$(( 8 + (RANDOM % 4) ))
    elif [ $slot_rand -eq 1 ]; then
      # Afternoon: 1 PM - 5 PM
      hour=$(( 13 + (RANDOM % 5) ))
    else
      # Evening: 7 PM - 11 PM
      hour=$(( 19 + (RANDOM % 5) ))
    fi
    
    minute=$(( RANDOM % 60 ))
    second=$(( RANDOM % 60 ))
    
    # Format time string with double digits
    formatted_hour=$(printf "%02d" $hour)
    formatted_min=$(printf "%02d" $minute)
    formatted_sec=$(printf "%02d" $second)
    
    commit_time="$formatted_hour:$formatted_min:$formatted_sec"
    full_date="$current_date $commit_time"
    
    # Append a dummy log change to track file writes
    echo "[$full_date] Commit #$((commit_count + 1)): $msg" >> "$LOG_FILE"
    git add "$LOG_FILE"
    
    # Commit with backdated author and committer dates
    GIT_AUTHOR_DATE="$full_date" GIT_COMMITTER_DATE="$full_date" git commit -m "$msg" --quiet
    
    commit_count=$(( commit_count + 1 ))
  done
done

echo "=============================================================================="
echo "Successfully generated $commit_count commits in $LOG_FILE!"
echo "=============================================================================="
echo "To push this history to GitHub, run the following commands:"
echo "  git remote add origin $REPO"
echo "  git push -u origin main --force"
echo "=============================================================================="
