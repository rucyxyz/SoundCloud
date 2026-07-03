import requests
from plyer import notification
import time

# SoundCloud APIのクライアントID
CLIENT_ID = 'your_soundcloud_client_id'

# SoundCloud APIから再生中の曲を取得する関数
def get_playing_track():
    url = 'https://api.soundcloud.com/me/activities'
    params = {'client_id': CLIENT_ID}
    response = requests.get(url, params=params)
    
    if response.status_code == 200:
        activities = response.json()
        # 最後に再生された曲を取得
        if activities['collection']:
            track = activities['collection'][0]['track']
            return track['title'], track['user']['username']
    return None, None

# 再生中の曲情報を通知する関数
def send_notification(track_title, track_user):
    notification.notify(
        title="Now Playing on SoundCloud",
        message=f"{track_title} by {track_user}",
        timeout=10  # 通知が10秒間表示される
    )

# 曲情報を定期的にチェックして通知する
while True:
    track_title, track_user = get_playing_track()
    
    if track_title and track_user:
        send_notification(track_title, track_user)
    else:
        send_notification("No track is playing", "No info available")
    
    time.sleep(30)  # 30秒ごとに更新
