source "https://rubygems.org"

# Jekyll only: no theme, no plugins, no extra gems.
# Pinned to the version GitHub Pages builds with, so local and published output match.
gem "jekyll", "~> 3.10"

# Ruby 3.4+ stopped bundling these standard libraries, which Jekyll 3's dependencies still use.
# GitHub Pages builds with Ruby 3.3, so these lines are skipped there.
if Gem::Version.new(RUBY_VERSION) >= Gem::Version.new("3.4")
  gem "base64"
  gem "bigdecimal"
end
