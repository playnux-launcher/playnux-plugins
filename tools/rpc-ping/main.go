// Command rpc-ping is the P11 out-of-process plugin prototype. It is not a
// catalog plugin: it speaks the experimental JSON-lines protocol over stdio.
package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"os"

	"github.com/playnux/core/plugins/host/rpc"
)

func main() {
	scanner := bufio.NewScanner(os.Stdin)
	scanner.Buffer(make([]byte, 0, 64<<10), rpc.DefaultMaxMessageBytes)
	encoder := json.NewEncoder(os.Stdout)
	for scanner.Scan() {
		var request rpc.Request
		if err := json.Unmarshal(scanner.Bytes(), &request); err != nil {
			fmt.Fprintln(os.Stderr, "rpc-ping: invalid request:", err)
			continue
		}
		response := rpc.Response{ID: request.ID}
		switch request.Method {
		case rpc.MethodHandshake:
			response.Result = mustJSON(rpc.HandshakeResult{
				ProtocolVersion: rpc.ProtocolVersion,
				PluginID:        "rpc-ping",
				Version:         "0.1.0",
				Capabilities:    []string{"library"},
			})
		case rpc.MethodPing:
			response.Result = mustJSON(map[string]string{"pong": "ok"})
		case rpc.MethodShutdown:
			response.Result = mustJSON(map[string]bool{"ok": true})
			_ = encoder.Encode(response)
			return
		default:
			response.Error = &rpc.RPCError{Code: "unknown_method", Message: request.Method}
		}
		if err := encoder.Encode(response); err != nil {
			fmt.Fprintln(os.Stderr, "rpc-ping: encode:", err)
			return
		}
	}
}

func mustJSON(value any) json.RawMessage {
	data, err := json.Marshal(value)
	if err != nil {
		panic(err)
	}
	return data
}
